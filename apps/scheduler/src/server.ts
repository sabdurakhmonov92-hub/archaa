import Fastify from "fastify";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import {
  RedisKeys,
  acquireLock,
  createRedisClients,
  releaseLock,
} from "@sa/cache";
import {
  computeCampaignPhase,
  getActiveCampaign,
  getEnv,
} from "@sa/config";
import {
  campaignsModule,
  leaderboardModule,
  type CoreContext,
} from "@sa/core";
import { createDbClients } from "@sa/db";
import { createLogger, degradationLevelGauge, metricsRegistry } from "@sa/observability";
import { IdentityVaultClient, deriveMidnightCrk } from "@sa/security";

export interface MidnightKeyManifest {
  campaignId: number;
  crkHex: string;
  releasedAt: string;
  revokedCapsuleIds: string[];
}

export async function publishMidnightManifest(
  ctx: CoreContext,
  campaignId: number,
): Promise<MidnightKeyManifest> {
  const crkHex = deriveMidnightCrk(ctx.env.CRK_MASTER_SECRET, campaignId);
  const revokedIds: string[] = [];

  for (const pool of ctx.db.router.getAllPools()) {
    const res = await pool.query<{ capsule_id: string }>(
      `SELECT capsule_id::text FROM capsules WHERE campaign_id = $1 AND status = 'blocked'`,
      [campaignId],
    );
    for (const r of res.rows) {
      revokedIds.push(r.capsule_id);
    }
  }

  const manifest: MidnightKeyManifest = {
    campaignId,
    crkHex,
    releasedAt: new Date().toISOString(),
    revokedCapsuleIds: revokedIds,
  };

  await ctx.redis.cache.set(
    RedisKeys.midnightManifest(campaignId),
    JSON.stringify(manifest),
    "EX",
    86400 * 14,
  );

  try {
    const s3 = new S3Client({
      region: "us-east-1",
      endpoint: ctx.env.S3_ENDPOINT,
      forcePathStyle: true,
      credentials: {
        accessKeyId: ctx.env.S3_ACCESS_KEY,
        secretAccessKey: ctx.env.S3_SECRET_KEY,
      },
    });
    await s3.send(
      new PutObjectCommand({
        Bucket: ctx.env.S3_BUCKET,
        Key: `manifests/manifest-${campaignId}.json`,
        Body: JSON.stringify(manifest),
        ContentType: "application/json",
        CacheControl: "public, max-age=30",
      }),
    );
  } catch (err) {
    ctx.logger.warn({ err }, "S3 manifest upload skipped; cached in Redis");
  }

  return manifest;
}

export async function runSchedulerTick(ctx: CoreContext): Promise<void> {
  const lockToken = await acquireLock(
    ctx.redis.state,
    RedisKeys.schedulerLock("cron_tick"),
    45,
  );
  if (!lockToken) return;

  try {
    const now = new Date();
    const schedule = getActiveCampaign(now);
    const targetPhase = computeCampaignPhase(now, schedule);
    const current = await campaignsModule.getCurrentCampaignState(ctx);

    if (current.phase !== targetPhase) {
      await campaignsModule.setCampaignPhase(ctx, schedule.id, targetPhase);
      ctx.logger.info({ from: current.phase, to: targetPhase }, "Campaign phase transitioned");
    }

    if (targetPhase === "midnight_unlock" || targetPhase === "post_holiday") {
      const existing = await ctx.redis.cache.get(RedisKeys.midnightManifest(schedule.id));
      if (!existing) {
        await publishMidnightManifest(ctx, schedule.id);
        ctx.logger.info({ campaignId: schedule.id }, "Published 00:00 Midnight CRK manifest");
      }
    }

    // Warm leaderboard snapshots
    await Promise.all([
      leaderboardModule.getLeaderboard(ctx, "region", null, "uz", "global"),
      leaderboardModule.getLeaderboard(ctx, "university", null, "uz", "global"),
      leaderboardModule.getLeaderboard(ctx, "office", null, "uz", "global"),
    ]);

    const flags = await campaignsModule.getEffectiveSystemFlags(ctx);
    const levelMap = { L0: 0, L1: 1, L2: 2, L3: 3 };
    degradationLevelGauge.set(levelMap[flags.degradationLevel]);
  } finally {
    await releaseLock(ctx.redis.state, RedisKeys.schedulerLock("cron_tick"), lockToken);
  }
}

async function main() {
  const env = getEnv();
  const logger = createLogger("sa-scheduler");
  const db = createDbClients(process.env);
  const redis = createRedisClients(env.REDIS_CACHE_URL, env.REDIS_STATE_URL);
  const vault = new IdentityVaultClient(db.vault, env.VAULT_MASTER_KEY);
  const ctx: CoreContext = { db, redis, env, logger, vault };

  const app = Fastify({ logger: false });
  app.get("/healthz", async () => ({ ok: true, role: "scheduler" }));
  app.get("/metrics", async (_req, reply) => {
    reply.header("content-type", metricsRegistry.contentType);
    return reply.send(await metricsRegistry.metrics());
  });

  app.get("/manifests/:filename", async (req, reply) => {
    const { filename } = req.params as { filename: string };
    const m = filename.match(/^manifest-(\d+)\.json$/);
    if (!m) {
      return reply.code(404).send({ code: "NOT_FOUND", message: "Manifest not found" });
    }
    const campaignId = Number(m[1]);
    const raw = await ctx.redis.cache.get(RedisKeys.midnightManifest(campaignId));
    if (!raw) {
      return reply.code(423).send({
        code: "LOCKED_UNTIL_MIDNIGHT",
        message: "Key manifest not released until January 1 00:00",
      });
    }
    reply.header("content-type", "application/json");
    return reply.send(raw);
  });

  const port = Number(process.env.PORT ?? 3004);
  await app.listen({ port, host: "0.0.0.0" });
  logger.info({ port }, "Sirli Archa Scheduler listening");

  const timer = setInterval(() => {
    runSchedulerTick(ctx).catch((err) => logger.error({ err }, "Scheduler tick error"));
  }, 30_000);
  void runSchedulerTick(ctx);

  const shutdown = async () => {
    clearInterval(timer);
    await app.close();
    await Promise.allSettled([db.close(), redis.close()]);
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

if (process.argv[1]?.endsWith("server.js") || process.argv[1]?.endsWith("server.ts")) {
  main().catch((err) => {
    console.error("Scheduler fatal error:", err);
    process.exit(1);
  });
}
