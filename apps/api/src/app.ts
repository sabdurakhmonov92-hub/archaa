import Fastify, { type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import { ZodError } from "zod";
import { RedisKeys, checkRateLimit, createRedisClients } from "@sa/cache";
import { getEnv, type BaseEnv } from "@sa/config";
import { AppError } from "@sa/contracts";
import {
  registerAllCoreRoutes,
  identityModule,
  type AuthenticatedRequest,
  type CoreContext,
} from "@sa/core";
import { createDbClients } from "@sa/db";
import {
  createLogger,
  createTraceContext,
  httpRequestDuration,
  httpRequestsTotal,
  metricsRegistry,
} from "@sa/observability";
import { IdentityVaultClient, verifySessionToken, type SessionClaims } from "@sa/security";

export interface ApiAppOptions {
  ctx?: CoreContext;
  env?: BaseEnv;
}

export async function buildApiApp(options: ApiAppOptions = {}): Promise<{
  app: FastifyInstance;
  ctx: CoreContext;
  close: () => Promise<void>;
}> {
  const env = options.env ?? getEnv();
  const logger = createLogger("sa-api");

  const ownResources = !options.ctx;
  const ctx: CoreContext =
    options.ctx ??
    (() => {
      const db = createDbClients(process.env);
      const redis = createRedisClients(env.REDIS_CACHE_URL, env.REDIS_STATE_URL);
      const vault = new IdentityVaultClient(db.vault, env.VAULT_MASTER_KEY);
      return { db, redis, env, logger, vault };
    })();

  const app = Fastify({
    logger: false,
    trustProxy: true,
    bodyLimit: 256 * 1024,
    keepAliveTimeout: 30_000,
    connectionTimeout: 10_000,
    requestTimeout: 15_000,
    maxRequestsPerSocket: 1_000,
  });

  await app.register(cors, {
    origin: true,
    credentials: true,
    exposedHeaders: ["ETag", "x-session-token", "x-request-id"],
  });
  await app.register(helmet, { contentSecurityPolicy: false });

  app.addHook("onRequest", async (req, reply) => {
    const reqId = (req.headers["x-request-id"] as string | undefined) ?? req.id;
    const trace = createTraceContext(reqId, req.headers["traceparent"] as string | undefined);
    (req as FastifyRequest & { _startHr?: bigint; _traceId?: string })._startHr =
      process.hrtime.bigint();
    (req as FastifyRequest & { _traceId?: string })._traceId = trace.traceId;
    reply.header("x-request-id", reqId);
    reply.header("x-trace-id", trace.traceId);
  });

  app.addHook("onResponse", async (req, reply) => {
    const start = (req as FastifyRequest & { _startHr?: bigint })._startHr;
    if (start) {
      const durSec = Number(process.hrtime.bigint() - start) / 1e9;
      const route = req.routeOptions?.url ?? req.url;
      const status = String(reply.statusCode);
      httpRequestDuration.observe({ method: req.method, route, status_code: status }, durSec);
      httpRequestsTotal.inc({ method: req.method, route, status_code: status });
    }
  });

  // Global rate limit guard: keyed per authenticated session token (240/min) or IP (600/min for CGNAT safety)
  const userRateLimit = Math.max(60, Number(process.env.HTTP_RATE_LIMIT_USER_PER_MIN) || 240);
  const ipRateLimit = Math.max(120, Number(process.env.HTTP_RATE_LIMIT_IP_PER_MIN) || 600);
  app.addHook("preHandler", async (req, reply) => {
    if (req.url === "/healthz" || req.url === "/readyz" || req.url === "/metrics") return;
    if (env.NODE_ENV === "test") return;
    const authHeader = req.headers.authorization;
    let verifiedUid: string | null = null;
    if (typeof authHeader === "string" && authHeader.startsWith("Bearer ") && authHeader.length > 16) {
      try {
        const claims = verifySessionToken(authHeader.slice(7).trim(), ctx.env.JWT_SECRET);
        verifiedUid = claims.uid;
        (req as AuthenticatedRequest).auth = claims;
      } catch {
        verifiedUid = null;
      }
    }
    const bucketId = verifiedUid !== null ? `u:${verifiedUid}` : req.ip || "unknown";
    const maxPerMin = verifiedUid !== null ? userRateLimit : ipRateLimit;
    const rl = await checkRateLimit(ctx.redis.state, RedisKeys.rateLimit(bucketId, "http_min"), maxPerMin, 60);
    if (!rl.allowed) {
      return reply.code(429).send({
        code: "RATE_LIMITED",
        message: "Too many requests",
        request_id: req.id,
        details: { retryAfterSeconds: rl.retryAfterSeconds },
      });
    }
  });

  async function resolveAuthFromHeaders(
    req: AuthenticatedRequest,
    reply?: FastifyReply,
  ): Promise<SessionClaims | null> {
    if (req.auth) return req.auth;

    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice(7).trim();
      const claims = verifySessionToken(token, ctx.env.JWT_SECRET);
      req.auth = claims;
      return claims;
    }

    const initData = req.headers["x-telegram-init-data"] as string | undefined;
    if (initData) {
      const session = await identityModule.authenticateWithTelegram(ctx, initData);
      const claims: SessionClaims = {
        uid: session.uid,
        tgId: session.tgId,
        lang: session.lang,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + session.expiresInSeconds,
      };
      req.auth = claims;
      if (reply) {
        reply.header("x-session-token", session.token);
      }
      return claims;
    }

    return null;
  }

  async function requireAuth(
    req: AuthenticatedRequest,
    reply: FastifyReply,
  ): Promise<SessionClaims> {
    const claims = await resolveAuthFromHeaders(req, reply);
    if (!claims) {
      throw new AppError("UNAUTHORIZED", "Authentication required", 401);
    }
    return claims;
  }

  async function optionalAuth(req: AuthenticatedRequest): Promise<SessionClaims | null> {
    try {
      return await resolveAuthFromHeaders(req);
    } catch {
      return null;
    }
  }

  app.get("/healthz", async () => ({ ok: true, role: "api" }));

  app.get("/readyz", async (_req, reply) => {
    try {
      await ctx.db.global.query("SELECT 1");
      await ctx.redis.cache.ping();
      return reply.send({ ok: true });
    } catch (err) {
      ctx.logger.error({ err }, "Readiness check failed");
      return reply.code(503).send({ ok: false });
    }
  });

  app.get("/metrics", async (_req, reply) => {
    reply.header("content-type", metricsRegistry.contentType);
    return reply.send(await metricsRegistry.metrics());
  });

  registerAllCoreRoutes(app, ctx, { requireAuth, optionalAuth });

  app.setErrorHandler((err, req, reply) => {
    if (err instanceof AppError) {
      return reply.code(err.statusCode).send({
        code: err.code,
        message: err.message,
        request_id: req.id,
        details: err.details,
      });
    }
    if (err instanceof ZodError) {
      return reply.code(400).send({
        code: "BAD_REQUEST",
        message: "Validation failed",
        request_id: req.id,
        details: { issues: err.issues },
      });
    }
    ctx.logger.error({ err, reqId: req.id, url: req.url }, "Unhandled API error");
    return reply.code(500).send({
      code: "INTERNAL_ERROR",
      message: "Internal server error",
      request_id: req.id,
    });
  });

  return {
    app,
    ctx,
    close: async () => {
      await app.close();
      if (ownResources) {
        await Promise.allSettled([ctx.db.close(), ctx.redis.close()]);
      }
    },
  };
}
