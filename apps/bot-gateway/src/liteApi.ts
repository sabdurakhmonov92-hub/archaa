import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import Fastify, { type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import type { BaseEnv } from "@sa/config";
import {
  signSessionToken,
  verifySessionToken,
  verifyTelegramInitData,
  verifyWebhookSecretToken,
} from "@sa/security";
import {
  claimHourlyGiftForUser,
  createSantaGroupLite,
  decodeMiniReferral,
  drawSantaGroupLite,
  formatSantaGroupForUser,
  getGlobalLeaderboard,
  getPublicQuizForOwner,
  getSantaGroupLite,
  getStoreStats,
  getStoreVersion,
  getUserFullSnapshot,
  getUserProfile,
  guessLetterAuthor,
  joinSantaGroupLite,
  NEW_YEAR_UNLOCK_MS,
  postSantaQaLite,
  recordCardCreatedForUser,
  recordReferralVisit,
  replyToBotLetter,
  saveBotLetter,
  triggerSparkForUser,
  updateUserProfile,
  updateUserQuiz,
  updateUserTree,
  type LetterHintType,
} from "./referralStore.js";

const DEFAULT_MINIAPP_DIST = fileURLToPath(new URL("../../miniapp/dist", import.meta.url));
const INIT_DATA_MAX_AGE_SEC = 24 * 60 * 60;
const SESSION_TTL_SEC = 12 * 60 * 60;

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".txt": "text/plain; charset=utf-8",
};

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function originHeaderVary(existing: number | string | string[] | undefined): string {
  const parts = String(existing ?? "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (!parts.some((p) => p.toLowerCase() === "accept-encoding")) {
    parts.push("Accept-Encoding");
  }
  return parts.join(", ");
}

export interface AuthedTelegramUser {
  tgId: number;
  name: string;
  username?: string;
  lang: "uz" | "ru";
}

export interface LiteApiOptions {
  env: BaseEnv;
  botUsername?: string;
  miniappDistDir?: string;
  getPollingStatus?: () => { active: boolean; lastError: string | null };
  notifyUser?: (tgId: number, html: string, startParam?: string, buttonLabel?: string) => Promise<void>;
  handleWebhookUpdate?: (update: unknown) => Promise<void>;
  onError?: (err: unknown, context: string) => void;
}

export function buildLiteHttpApp(options: LiteApiOptions): FastifyInstance {
  const { env } = options;
  const botUsername = (options.botUsername ?? env.BOT_USERNAME).replace(/^@/, "");
  const rendererBase = env.RENDERER_URL.replace(/\/$/, "");
  const distDir = path.resolve(options.miniappDistDir ?? DEFAULT_MINIAPP_DIST);
  const startedAt = Date.now();

  const isTestMode = env.NODE_ENV === "test" || Boolean(process.env.VITEST);

  // Bounded, non-blocking FIFO notification queue paced under Telegram Bot API limits (default 28 msg/s)
  interface NotifyJob {
    tgId: number;
    html: string;
    startParam?: string;
    buttonLabel?: string;
  }
  const NOTIFY_MAX_QUEUE = Math.max(500, Number(process.env.LITE_NOTIFY_MAX_QUEUE) || 15_000);
  const NOTIFY_RATE_PER_SEC = Math.max(1, Math.min(1_000, Number(process.env.LITE_NOTIFY_RATE_PER_SEC) || 28));
  const NOTIFY_MAX_INFLIGHT = Math.max(1, Math.min(32, Number(process.env.LITE_NOTIFY_MAX_INFLIGHT) || 8));
  const notifyQueue: NotifyJob[] = [];
  let notifyHead = 0;
  let notifyInflight = 0;
  let notifyDropped = 0;
  let notifyTokens = NOTIFY_RATE_PER_SEC;
  let notifyLastRefill = Date.now();
  let notifyTimer: ReturnType<typeof setTimeout> | null = null;
  const notifyPerChatNextMs = new Map<number, number>();

  const scheduleNotifyDrain = (delayMs: number) => {
    if (notifyTimer) return;
    notifyTimer = setTimeout(() => {
      notifyTimer = null;
      drainNotifyQueue();
    }, Math.max(10, delayMs));
    notifyTimer.unref?.();
  };

  const drainNotifyQueue = () => {
    if (!options.notifyUser) return;
    const now = Date.now();
    const elapsedSec = (now - notifyLastRefill) / 1000;
    if (elapsedSec > 0) {
      notifyTokens = Math.min(NOTIFY_RATE_PER_SEC, notifyTokens + elapsedSec * NOTIFY_RATE_PER_SEC);
      notifyLastRefill = now;
    }
    if (notifyPerChatNextMs.size > 15_000) {
      for (const [id, nextTs] of notifyPerChatNextMs) {
        if (nextTs <= now) notifyPerChatNextMs.delete(id);
        if (notifyPerChatNextMs.size <= 8_000) break;
      }
    }

    let scanned = 0;
    const pending = notifyQueue.length - notifyHead;
    while (notifyHead < notifyQueue.length && notifyInflight < NOTIFY_MAX_INFLIGHT && notifyTokens >= 1 && scanned < pending) {
      const job = notifyQueue[notifyHead++]!;
      scanned += 1;
      const nextAllowed = notifyPerChatNextMs.get(job.tgId) ?? 0;
      if (nextAllowed > now) {
        notifyQueue.push(job);
        continue;
      }
      notifyTokens -= 1;
      notifyPerChatNextMs.set(job.tgId, now + 1_000);
      notifyInflight += 1;
      void options
        .notifyUser(job.tgId, job.html, job.startParam, job.buttonLabel)
        .catch((err) => {
          options.onError?.(err, `notifyUser:${job.tgId}`);
        })
        .finally(() => {
          notifyInflight -= 1;
          if (notifyHead < notifyQueue.length) {
            scheduleNotifyDrain(Math.ceil(1_000 / NOTIFY_RATE_PER_SEC));
          }
        });
    }

    if (notifyHead > 1_024 && notifyHead * 2 >= notifyQueue.length) {
      notifyQueue.splice(0, notifyHead);
      notifyHead = 0;
    } else if (notifyHead === notifyQueue.length) {
      notifyQueue.length = 0;
      notifyHead = 0;
    }

    if (notifyHead < notifyQueue.length) {
      const waitMs = notifyTokens < 1 ? Math.ceil((1 - notifyTokens) * (1_000 / NOTIFY_RATE_PER_SEC)) : 120;
      scheduleNotifyDrain(waitMs);
    }
  };

  const notify = async (
    tgId: number,
    html: string,
    startParam?: string,
    buttonLabel?: string,
  ): Promise<void> => {
    if (!options.notifyUser || tgId <= 0) return;
    if (isTestMode) {
      await options.notifyUser(tgId, html, startParam, buttonLabel).catch((err) => {
        options.onError?.(err, `notifyUser:${tgId}`);
      });
      return;
    }
    if (notifyQueue.length - notifyHead >= NOTIFY_MAX_QUEUE) {
      notifyDropped += 1;
      if (notifyDropped === 1 || notifyDropped % 500 === 0) {
        options.onError?.(new Error(`Notification queue saturated (dropped=${notifyDropped})`), "notifyQueue");
      }
      return;
    }
    notifyQueue.push({
      tgId,
      html,
      ...(startParam !== undefined ? { startParam } : {}),
      ...(buttonLabel !== undefined ? { buttonLabel } : {}),
    });
    drainNotifyQueue();
  };

  const app = Fastify({
    logger: false,
    trustProxy: true,
    bodyLimit: 512 * 1024,
    keepAliveTimeout: 30_000,
    connectionTimeout: 10_000,
    requestTimeout: 15_000,
    maxRequestsPerSocket: 1_000,
  });

  app.addHook("onClose", async () => {
    if (notifyTimer) {
      clearTimeout(notifyTimer);
      notifyTimer = null;
    }
  });

  // Pre-serialized JSON + optional gzip helper with weak ETag (304 Not Modified)
  interface EncodedJsonPayload {
    raw: Buffer;
    gz: Buffer | null;
    etag: string;
    version: number;
    builtAt: number;
  }
  const encodeJsonPayload = (value: unknown, version: number): EncodedJsonPayload => {
    const raw = Buffer.from(JSON.stringify(value), "utf8");
    const gz = raw.length >= 1024 ? gzipSync(raw, { level: 4 }) : null;
    const digest = createHash("sha1").update(raw).digest("base64url").slice(0, 16);
    return { raw, gz, etag: `W/"${digest}"`, version, builtAt: Date.now() };
  };
  const sendEncodedJson = (req: FastifyRequest, reply: FastifyReply, payload: EncodedJsonPayload) => {
    reply.header("etag", payload.etag);
    if (req.headers["if-none-match"] === payload.etag) {
      return reply.code(304).send();
    }
    reply.header("content-type", "application/json; charset=utf-8");
    const acceptEnc = String(req.headers["accept-encoding"] ?? "");
    if (payload.gz && /\bgzip\b/i.test(acceptEnc)) {
      reply.header("content-encoding", "gzip");
      reply.header("vary", originHeaderVary(reply.getHeader("vary")));
      return reply.send(payload.gz);
    }
    return reply.send(payload.raw);
  };

  const stateJsonCache = new Map<string, EncodedJsonPayload>();
  const MAX_STATE_CACHE = 5_000;
  let leaderboardJsonCache: EncodedJsonPayload | null = null;

  // Bounded LRU + singleflight deduplication for /cards/* greeting card images
  interface CachedCardResponse {
    status: number;
    body: Buffer;
    contentType: string | null;
    cacheControl: string | null;
    expiresAt: number;
  }
  const cardCache = new Map<string, CachedCardResponse>();
  const cardInflight = new Map<string, Promise<CachedCardResponse>>();
  const MAX_CARD_CACHE = 128;
  const CARD_CACHE_TTL_MS = 5 * 60_000;
  const CARD_MAX_BYTES = 2 * 1024 * 1024;

  // Bounded in-memory rate limiter for /api/* (keyed per session token hash or IP for CGNAT safety)
  const rlBuckets = new Map<string, { count: number; resetAt: number }>();
  const RL_WINDOW_MS = 60_000;
  const RL_USER_LIMIT = Math.max(60, Number(process.env.LITE_RATE_LIMIT_USER_PER_MIN) || 300);
  const RL_IP_LIMIT = Math.max(120, Number(process.env.LITE_RATE_LIMIT_IP_PER_MIN) || 600);
  const checkLiteRateLimit = (req: FastifyRequest): { allowed: boolean; retryAfterSec: number } => {
    if (env.NODE_ENV === "test" || Boolean(process.env.VITEST)) {
      return { allowed: true, retryAfterSec: 0 };
    }
    const now = Date.now();
    if (rlBuckets.size > 20_000) {
      for (const [k, b] of rlBuckets) {
        if (b.resetAt <= now) rlBuckets.delete(k);
        if (rlBuckets.size <= 12_000) break;
      }
      if (rlBuckets.size > 20_000) rlBuckets.clear();
    }
    const auth = req.headers.authorization;
    let verifiedTgId: number | null = null;
    if (typeof auth === "string" && auth.startsWith("Bearer ") && auth.length > 16) {
      try {
        verifiedTgId = verifySessionToken(auth.slice(7).trim(), env.JWT_SECRET).tgId;
      } catch {
        verifiedTgId = null;
      }
    }
    const key = verifiedTgId !== null ? `u:${verifiedTgId}` : `ip:${req.ip || "unknown"}`;
    const limit = verifiedTgId !== null ? RL_USER_LIMIT : RL_IP_LIMIT;
    let bucket = rlBuckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 1, resetAt: now + RL_WINDOW_MS };
      rlBuckets.set(key, bucket);
      return { allowed: true, retryAfterSec: 0 };
    }
    bucket.count += 1;
    if (bucket.count > limit) {
      return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
    }
    return { allowed: true, retryAfterSec: 0 };
  };

  // In-memory cache (raw + pre-compressed gzip) for static files in apps/miniapp/dist
  const COMPRESSIBLE_EXTS = new Set([".html", ".js", ".mjs", ".css", ".json", ".svg", ".txt"]);
  interface CachedStaticFile {
    raw: Buffer;
    gz: Buffer | null;
    sig: string;
    checkedAt: number;
  }
  const staticCache = new Map<string, CachedStaticFile>();
  const readStaticCached = (filePath: string, ext: string, immutable: boolean): CachedStaticFile | null => {
    const now = Date.now();
    const hit = staticCache.get(filePath);
    if (hit && (immutable || now - hit.checkedAt < 2_000)) {
      return hit;
    }
    try {
      const st = fs.statSync(filePath);
      if (!st.isFile()) return null;
      const sig = `${st.mtimeMs}:${st.size}`;
      if (hit && hit.sig === sig) {
        hit.checkedAt = now;
        return hit;
      }
      const raw = fs.readFileSync(filePath);
      const gz = COMPRESSIBLE_EXTS.has(ext) && raw.length >= 1024 ? gzipSync(raw, { level: 6 }) : null;
      const entry: CachedStaticFile = { raw, gz, sig, checkedAt: now };
      if (staticCache.size >= 64) {
        const oldestKey = staticCache.keys().next().value;
        if (oldestKey) staticCache.delete(oldestKey);
      }
      staticCache.set(filePath, entry);
      return entry;
    } catch {
      staticCache.delete(filePath);
      return null;
    }
  };

  // Permissive CORS for Telegram WebView & optional cross-origin Firebase frontend
  app.addHook("onRequest", async (req, reply) => {
    const origin = req.headers.origin;
    if (origin) {
      reply.header("access-control-allow-origin", origin);
      reply.header("vary", "Origin");
      reply.header("access-control-allow-credentials", "true");
    } else {
      reply.header("access-control-allow-origin", "*");
    }
    reply.header("access-control-allow-methods", "GET,POST,PATCH,DELETE,OPTIONS");
    reply.header(
      "access-control-allow-headers",
      "Content-Type, Authorization, If-None-Match, X-Telegram-Init-Data, X-Dev-Tg-Id, X-Dev-Tg-Name",
    );
    reply.header("access-control-expose-headers", "ETag, x-session-token");
    if (req.method === "OPTIONS") {
      return reply.code(204).send();
    }
    if (req.url.startsWith("/api/")) {
      const rl = checkLiteRateLimit(req);
      if (!rl.allowed) {
        reply.header("retry-after", String(rl.retryAfterSec));
        return reply.code(429).send({
          ok: false,
          code: "RATE_LIMITED",
          message: "Juda ko'p so'rov yuborildi, biroz kuting",
          retryAfterSeconds: rl.retryAfterSec,
        });
      }
    }
  });

  function resolveAuth(req: FastifyRequest, reply: FastifyReply): AuthedTelegramUser | null {
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice(7).trim();
      try {
        const claims = verifySessionToken(token, env.JWT_SECRET);
        const existing = getUserProfile(claims.tgId);
        return {
          tgId: claims.tgId,
          name: existing.name,
          username: existing.username,
          lang: claims.lang,
        };
      } catch {
        // Fall through to verify fresh Telegram initData if JWT expired
      }
    }

    const rawInitData = req.headers["x-telegram-init-data"] as string | undefined;
    if (rawInitData && rawInitData.trim().length > 0) {
      const verified = verifyTelegramInitData(rawInitData, env.BOT_TOKEN, INIT_DATA_MAX_AGE_SEC);
      const u = verified.user;
      const lang: "uz" | "ru" = u.language_code?.startsWith("ru") ? "ru" : "uz";
      const name = [u.first_name, u.last_name].filter(Boolean).join(" ").trim().slice(0, 24) || "Do'st";
      const jwt = signSessionToken(
        { uid: String(u.id), tgId: u.id, lang },
        env.JWT_SECRET,
        SESSION_TTL_SEC,
      );
      reply.header("x-session-token", jwt);
      return {
        tgId: u.id,
        name,
        username: u.username,
        lang,
      };
    }

    // Opt-in local development/testing header (disabled unless explicitly enabled outside production)
    if (env.NODE_ENV !== "production" && process.env.ALLOW_DEV_USER === "1") {
      const devId = Number(req.headers["x-dev-tg-id"] ?? 0);
      if (Number.isFinite(devId) && devId > 0) {
        const devName = String(req.headers["x-dev-tg-name"] ?? "DevUser").trim().slice(0, 24) || "DevUser";
        return { tgId: Math.floor(devId), name: devName, lang: "uz" };
      }
    }

    return null;
  }

  function requireAuth(req: FastifyRequest, reply: FastifyReply): AuthedTelegramUser | null {
    try {
      const user = resolveAuth(req, reply);
      if (!user) {
        void reply.code(401).send({ ok: false, code: "UNAUTHORIZED", message: "Telegram orqali kiring" });
        return null;
      }
      return user;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unauthorized";
      void reply.code(401).send({ ok: false, code: "UNAUTHORIZED", message });
      return null;
    }
  }

  function formatStateResponse(user: AuthedTelegramUser) {
    const snap = getUserFullSnapshot(user.tgId, {
      name: user.name,
      username: user.username,
      lang: user.lang,
    });
    return {
      ok: true,
      botUsername,
      ...snap,
    };
  }

  app.get("/healthz", async () => {
    const polling = options.getPollingStatus?.() ?? { active: false, lastError: null };
    return {
      ok: true,
      mode: "lite",
      botUsername,
      botPolling: polling.active,
      ...(polling.lastError ? { lastPollingError: polling.lastError } : {}),
      miniappBuilt: fs.existsSync(path.join(distDir, "index.html")),
      uptimeSec: Math.floor((Date.now() - startedAt) / 1000),
      stats: getStoreStats(),
    };
  });

  if (options.handleWebhookUpdate) {
    app.post("/webhook", async (req, reply) => {
      const secret = req.headers["x-telegram-bot-api-secret-token"] as string | undefined;
      if (!verifyWebhookSecretToken(secret, env.WEBHOOK_SECRET)) {
        return reply.code(401).send({ ok: false, error: "Invalid webhook secret" });
      }
      try {
        await options.handleWebhookUpdate!(req.body);
      } catch (err) {
        options.onError?.(err, "webhook");
      }
      return reply.send({ ok: true });
    });
  }

  // Full live state for authenticated Mini App user
  app.get("/api/state", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const storeVer = getStoreVersion();
    const unlockedBit = Date.now() >= NEW_YEAR_UNLOCK_MS ? 1 : 0;
    const cacheKey = `${user.tgId}:${user.lang}:${unlockedBit}:${user.name}:${user.username ?? ""}`;
    let encoded = stateJsonCache.get(cacheKey);
    if (!encoded || encoded.version !== storeVer) {
      encoded = encodeJsonPayload(formatStateResponse(user), storeVer);
      if (stateJsonCache.size >= MAX_STATE_CACHE) {
        const oldestKey = stateJsonCache.keys().next().value;
        if (oldestKey) stateJsonCache.delete(oldestKey);
      }
      stateJsonCache.set(cacheKey, encoded);
    }
    return sendEncodedJson(req, reply, encoded);
  });

  app.patch("/api/profile", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const body = (req.body ?? {}) as Record<string, unknown>;
    const { pointsAwarded } = updateUserProfile(user.tgId, {
      ...(typeof body.name === "string" ? { name: body.name } : {}),
      ...(user.username ? { username: user.username } : {}),
      ...(body.lang === "uz" || body.lang === "ru" ? { lang: body.lang } : {}),
      ...(typeof body.onboarded === "boolean" ? { onboarded: body.onboarded } : {}),
      ...(typeof body.countryCode === "string" ? { countryCode: body.countryCode } : {}),
      ...(typeof body.countryLabel === "string" ? { countryLabel: body.countryLabel } : {}),
      ...(typeof body.countryFlag === "string" ? { countryFlag: body.countryFlag } : {}),
      ...(typeof body.phone === "string" ? { phone: body.phone } : {}),
    });
    return reply.send({ ...formatStateResponse(user), pointsAwarded });
  });

  app.patch("/api/tree", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const body = (req.body ?? {}) as Record<string, unknown>;
    updateUserTree(user.tgId, {
      ...(typeof body.activeTree === "string" ? { activeTree: body.activeTree } : {}),
      ...(typeof body.activePresetId === "string" ? { activePresetId: body.activePresetId } : {}),
      ...(Array.isArray(body.placedOrnaments) ? { placedOrnaments: body.placedOrnaments as string[] } : {}),
    });
    return reply.send(formatStateResponse(user));
  });

  app.post("/api/quiz", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const body = (req.body ?? {}) as Record<string, unknown>;
    const { pointsAwarded } = updateUserQuiz(user.tgId, {
      ...(typeof body.deckSeed === "number" ? { deckSeed: body.deckSeed } : {}),
      ...(typeof body.questionCount === "number" ? { questionCount: body.questionCount } : {}),
      ...(Array.isArray(body.myAnswers) ? { myAnswers: body.myAnswers as number[] } : {}),
      ...(body.customOptions && typeof body.customOptions === "object"
        ? { customOptions: body.customOptions as Record<string, string> }
        : {}),
      ...(typeof body.selfWordId === "number" ? { selfWordId: body.selfWordId } : {}),
      markSaved: body.markSaved !== false,
    });
    return reply.send({ ...formatStateResponse(user), pointsAwarded });
  });

  // Public quiz snapshot for a friend solving ownerTgId's quiz
  app.get("/api/quiz/:ownerTgId", async (req, reply) => {
    const { ownerTgId: rawOwner } = req.params as { ownerTgId: string };
    const q = (req.query ?? {}) as { ref?: string };
    const ownerTgId = Number(rawOwner);
    if (!Number.isFinite(ownerTgId) || ownerTgId <= 0) {
      return reply.code(400).send({ ok: false, message: "Noto'g'ri foydalanuvchi ID" });
    }
    let viewerTgId: number | undefined;
    try {
      viewerTgId = resolveAuth(req, reply)?.tgId;
    } catch {
      viewerTgId = undefined;
    }
    const decoded = typeof q.ref === "string" ? decodeMiniReferral(q.ref) : null;
    const quiz = getPublicQuizForOwner(ownerTgId, decoded, viewerTgId);
    if (!quiz) {
      return reply.code(404).send({ ok: false, message: "Savolnoma topilmadi" });
    }
    return reply.send({ ok: true, quiz });
  });

  // Automatically register a referral visit even when opened directly inside the Mini App
  app.post("/api/referral/visit", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const body = (req.body ?? {}) as { refParam?: string; inviterTgId?: number; inviterName?: string };
    const decoded = typeof body.refParam === "string" ? decodeMiniReferral(body.refParam) : null;
    const inviterTgId = decoded?.tgId ?? Number(body.inviterTgId ?? 0);
    const inviterNameHint = decoded?.name ?? body.inviterName;

    if (!Number.isFinite(inviterTgId) || inviterTgId <= 0 || inviterTgId === user.tgId) {
      return reply.send({ ok: true, recorded: false, self: inviterTgId === user.tgId });
    }

    const me = getUserProfile(user.tgId, { name: user.name, username: user.username, lang: user.lang });
    const friendName = me.name !== "Mehmon" ? me.name : user.name;
    const result = recordReferralVisit(inviterTgId, user.tgId, friendName, 0, 8, me.countryCode, undefined, undefined, {
      answered: false,
      friendUsername: user.username,
      inviterNameHint,
    });

    if (result.isNew) {
      await notify(
        inviterTgId,
        `🎉 <b>Yangi do'st!</b> ${escHtml(friendName)} referal havolang orqali kirdi (+50 ⭐)!\n\n` +
          `👥 To'g'ridan-to'g'ri: <b>${result.directCount} ta</b>` +
          (result.networkCount > 0 ? ` • 🌐 Tarmoq: <b>${result.networkCount} ta</b>` : "") +
          `\n🎄 Jami archangda: <b>${result.count} ta</b>`,
        undefined,
        "🎄 Archamni ko'rish",
      );
      for (const anc of result.ancestorCredits) {
        await notify(
          anc.ancestorTgId,
          `🌐 <b>Tarmog'ingiz kengaydi (${anc.depth}-daraja)!</b>\n\n` +
            `Do'stingiz orqali <b>${escHtml(friendName)}</b> qo'shildi (+${anc.pointsAwarded} ⭐)!\n` +
            `🎄 Jami archangizda: <b>${anc.totalFriendsCount} ta</b>`,
          undefined,
          "🎄 Archamni ko'rish",
        );
      }
    }

    return reply.send({
      ok: true,
      recorded: true,
      isNew: result.isNew,
      inviterTotalCount: result.count,
    });
  });

  // Automatically score & submit friend's quiz guess and notify the owner immediately
  app.post("/api/quiz/:ownerTgId/guess", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const { ownerTgId: rawOwner } = req.params as { ownerTgId: string };
    const ownerTgId = Number(rawOwner);
    if (!Number.isFinite(ownerTgId) || ownerTgId <= 0) {
      return reply.code(400).send({ ok: false, message: "Noto'g'ri egasi ID" });
    }
    if (ownerTgId === user.tgId) {
      return reply.code(400).send({ ok: false, message: "O'z savolnomangizni baholab bo'lmaydi" });
    }

    const body = (req.body ?? {}) as {
      answers?: number[];
      wordId?: number;
      refParam?: string;
      friendName?: string;
      countryCode?: string;
      phone?: string;
    };
    const decoded = typeof body.refParam === "string" ? decodeMiniReferral(body.refParam) : null;
    const quiz = getPublicQuizForOwner(ownerTgId, decoded, user.tgId);
    if (!quiz) {
      return reply.code(404).send({ ok: false, message: "Savolnoma topilmadi" });
    }

    const submitted = Array.isArray(body.answers) ? body.answers : [];
    const total = Math.max(1, quiz.answers.length);
    let score = 0;
    for (let i = 0; i < total; i++) {
      const chosen = Number(submitted[i]);
      if (Number.isFinite(chosen) && chosen === quiz.answers[i]) {
        score += 1;
      }
    }

    const me = getUserProfile(user.tgId, { name: user.name, username: user.username, lang: user.lang });
    const displayName =
      (typeof body.friendName === "string" && body.friendName.trim().length >= 2
        ? body.friendName.trim().slice(0, 24)
        : me.name !== "Mehmon"
          ? me.name
          : user.name) || "Do'st";
    const cc = typeof body.countryCode === "string" && body.countryCode ? body.countryCode : me.countryCode;
    const phone = typeof body.phone === "string" && body.phone ? body.phone : me.phone;
    const wordId = typeof body.wordId === "number" ? body.wordId : undefined;

    const result = recordReferralVisit(ownerTgId, user.tgId, displayName, score, total, cc, phone, wordId, {
      answered: true,
      friendUsername: user.username,
      inviterNameHint: quiz.ownerName,
    });

    const pct = Math.round((score / total) * 100);
    if (result.isNew || result.newlyAnswered || result.scoreImproved) {
      const bonusBit = result.inviterPointsAwarded > 0 ? ` (+${result.inviterPointsAwarded} ⭐)` : "";
      const metaBits = [
        cc ? `🌍 ${escHtml(cc.toUpperCase())}` : "",
        phone && phone.replace(/\D/g, "").length >= 7 ? `📞 ${escHtml(phone)}` : "",
      ]
        .filter(Boolean)
        .join(" • ");
      await notify(
        ownerTgId,
        `🔥 <b>${escHtml(displayName)}</b> sening savollaringdan <b>${score}/${total} (${pct}%)</b> to'g'ri topdi!${bonusBit}` +
          (metaBits ? `\n${metaBits}` : "") +
          `\n\n👥 To'g'ridan-to'g'ri: <b>${result.directCount} ta</b>` +
          (result.networkCount > 0 ? ` • 🌐 Tarmoq: <b>${result.networkCount} ta</b>` : "") +
          `\n🎄 Jami archangda: <b>${result.count} ta</b>`,
        undefined,
        "🎄 Archamni ko'rish",
      );
      for (const anc of result.ancestorCredits) {
        await notify(
          anc.ancestorTgId,
          `🌐 <b>Tarmog'ingiz kengaydi (${anc.depth}-daraja)!</b>\n\n` +
            `Do'stingiz orqali <b>${escHtml(displayName)}</b> qo'shildi (+${anc.pointsAwarded} ⭐)!\n` +
            `🎄 Jami archangizda: <b>${anc.totalFriendsCount} ta</b>`,
          undefined,
          "🎄 Archamni ko'rish",
        );
      }
    }

    return reply.send({
      ok: true,
      score,
      maxScore: total,
      percent: pct,
      isNew: result.isNew,
      newlyAnswered: result.newlyAnswered,
      scoreImproved: result.scoreImproved,
      friendPointsAwarded: result.friendPointsAwarded,
      inviterTotalCount: result.count,
      state: formatStateResponse(user),
    });
  });

  // Sealed 2027 letters (unified with bot /start letter_<tgId> and /maktublar)
  app.post("/api/letters", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const body = (req.body ?? {}) as {
      toTgId?: number;
      text?: string;
      hintType?: LetterHintType;
      hintText?: string;
      isSelfNote?: boolean;
    };
    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (text.length < 3) {
      return reply.code(400).send({ ok: false, message: "Kamida 3 ta belgi yozing" });
    }
    const targetTgId =
      body.isSelfNote || !body.toTgId || Number(body.toTgId) <= 0 ? user.tgId : Math.floor(Number(body.toTgId));
    const isSelf = Boolean(body.isSelfNote || targetTgId === user.tgId);
    const hintType: LetterHintType =
      body.hintType === "anonymous" ||
      body.hintType === "emoji" ||
      body.hintType === "initial" ||
      body.hintType === "named"
        ? body.hintType
        : "anonymous";

    const me = getUserProfile(user.tgId, { name: user.name, username: user.username, lang: user.lang });
    const senderName = me.name !== "Mehmon" ? me.name : user.name;
    const saved = saveBotLetter(targetTgId, user.tgId, senderName, text, {
      hintType,
      hintText: body.hintText ?? null,
      isSelfNote: isSelf,
    });

    if (!isSelf) {
      await notify(
        targetTgId,
        `💌 <b>Sizga yangi sirli Yangi yil maktubi keldi!</b> (+${saved.receiverPoints} ⭐)\n\n` +
          `🔐 Jami muhrlangan maktublar: <b>${saved.count} ta</b>\n` +
          `1-yanvar 00:00 da Mini App va <code>/maktublar</code> orqali ochiladi ✨`,
        "letters",
        "💌 Maktublar qutisini ochish",
      );
    }

    return reply.send({
      ok: true,
      capsuleId: saved.letter.id,
      isSelfNote: isSelf,
      senderPointsAwarded: saved.senderPoints,
      state: formatStateResponse(user),
    });
  });

  app.post("/api/letters/:capsuleId/guess-who", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const { capsuleId } = req.params as { capsuleId: string };
    const body = (req.body ?? {}) as { candidateTgId?: number | string };
    const candidateTgId = Number(body.candidateTgId ?? 0);
    if (!Number.isFinite(candidateTgId) || candidateTgId <= 0) {
      return reply.code(400).send({ ok: false, message: "Nomzodni tanlang" });
    }
    const res = guessLetterAuthor(user.tgId, capsuleId, candidateTgId);
    if (!res.ok) {
      return reply.code(400).send({ ok: false, message: res.error });
    }
    return reply.send({ ...res, state: formatStateResponse(user) });
  });

  app.post("/api/letters/:capsuleId/reply", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const { capsuleId } = req.params as { capsuleId: string };
    const body = (req.body ?? {}) as { text?: string };
    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text) {
      return reply.code(400).send({ ok: false, message: "Javob matnini yozing" });
    }
    const res = replyToBotLetter(user.tgId, capsuleId, text);
    if (!res.ok) {
      return reply.code(400).send({ ok: false, message: res.error });
    }
    if (res.letter.fromTgId > 0 && res.letter.fromTgId !== user.tgId) {
      await notify(
        res.letter.fromTgId,
        `💌 <b>${escHtml(res.ownerName)}</b> sizning 2027 maktubingizga javob yozdi:\n\n“${escHtml(text)}”`,
        "letters",
        "🎄 Archani ochish",
      );
    }
    return reply.send({ ok: true, replyText: text, state: formatStateResponse(user) });
  });

  app.post("/api/hourly-gift", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const res = claimHourlyGiftForUser(user.tgId);
    return reply.send({
      ok: res.ok,
      pointsEarned: res.pointsEarned,
      cooldownLeftMs: res.cooldownLeftMs,
      unlockedClue: res.unlockedClue,
      state: formatStateResponse(user),
    });
  });

  app.post("/api/spark", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const res = triggerSparkForUser(user.tgId);
    return reply.send({
      ok: true,
      pointsEarned: res.pointsEarned,
      cooldownLeftMs: res.cooldownLeftMs,
      state: formatStateResponse(user),
    });
  });

  app.post("/api/card-event", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const body = (req.body ?? {}) as { recipientLabel?: string; count?: number };
    const res = recordCardCreatedForUser(
      user.tgId,
      typeof body.recipientLabel === "string" ? body.recipientLabel : "Do'stim",
      typeof body.count === "number" ? body.count : 1,
    );
    return reply.send({
      ok: true,
      pointsEarned: res.pointsEarned,
      state: formatStateResponse(user),
    });
  });

  app.get("/api/leaderboards", async (req, reply) => {
    const storeVer = getStoreVersion();
    const now = Date.now();
    const fresh =
      leaderboardJsonCache &&
      (leaderboardJsonCache.version === storeVer || (!isTestMode && now - leaderboardJsonCache.builtAt < 3_000));
    if (!fresh) {
      leaderboardJsonCache = encodeJsonPayload(
        { ok: true, entries: getGlobalLeaderboard(30) },
        storeVer,
      );
    }
    reply.header("cache-control", "public, max-age=3");
    return sendEncodedJson(req, reply, leaderboardJsonCache!);
  });

  // Secret Santa groups persisted across users
  app.post("/api/santa/groups", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const body = (req.body ?? {}) as { title?: string; budgetHint?: string };
    const me = getUserProfile(user.tgId, { name: user.name });
    const group = createSantaGroupLite(
      user.tgId,
      me.name !== "Mehmon" ? me.name : user.name,
      typeof body.title === "string" ? body.title : "Do'stlar Qor Bobosi",
      typeof body.budgetHint === "string" ? body.budgetHint : undefined,
    );
    return reply.send({ ok: true, group: formatSantaGroupForUser(group, user.tgId) });
  });

  app.get("/api/santa/groups/:code", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const { code } = req.params as { code: string };
    const group = getSantaGroupLite(code);
    if (!group) return reply.code(404).send({ ok: false, message: "Guruh topilmadi" });
    return reply.send({ ok: true, group: formatSantaGroupForUser(group, user.tgId) });
  });

  app.post("/api/santa/groups/:code/join", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const { code } = req.params as { code: string };
    const me = getUserProfile(user.tgId, { name: user.name });
    const res = joinSantaGroupLite(code, user.tgId, me.name !== "Mehmon" ? me.name : user.name);
    if (!res.ok) return reply.code(400).send({ ok: false, message: res.error });
    return reply.send({ ok: true, group: formatSantaGroupForUser(res.group, user.tgId) });
  });

  app.post("/api/santa/groups/:code/draw", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const { code } = req.params as { code: string };
    const res = drawSantaGroupLite(code, user.tgId);
    if (!res.ok) return reply.code(400).send({ ok: false, message: res.error });
    for (const member of res.group.members) {
      const recId = res.group.assignments[String(member.tgId)];
      const rec = res.group.members.find((m) => m.tgId === recId);
      if (rec) {
        await notify(
          member.tgId,
          `🎅 <b>Maxfiy Qor Bobo («${escHtml(res.group.title)}») qur'asi tashlandi!</b>\n\n🎁 Siz sovg'a beradigan inson: <b>${escHtml(rec.name)}</b>`,
          `santa_${res.group.inviteCode}`,
          "🎅 Guruhni ochish",
        );
      }
    }
    return reply.send({ ok: true, group: formatSantaGroupForUser(res.group, user.tgId) });
  });

  app.post("/api/santa/groups/:code/qa", async (req, reply) => {
    const user = requireAuth(req, reply);
    if (!user) return;
    const { code } = req.params as { code: string };
    const body = (req.body ?? {}) as { text?: string; targetRole?: "giver" | "recipient" };
    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text) return reply.code(400).send({ ok: false, message: "Xabar yozing" });
    const role = body.targetRole === "giver" ? "giver" : "recipient";
    const res = postSantaQaLite(code, user.tgId, role, text);
    if (!res.ok) return reply.code(400).send({ ok: false, message: res.error });
    await notify(
      res.toTgId,
      `🎅 <b>Maxfiy Qor Bobo («${escHtml(res.group.title)}») — sirli xabar:</b>\n\n“${escHtml(text)}”`,
      `santa_${res.group.inviteCode}`,
      "🎅 Javob berish",
    );
    return reply.send({ ok: true, group: formatSantaGroupForUser(res.group, user.tgId) });
  });

  // Reverse proxy greeting card previews with singleflight deduplication & bounded LRU cache
  app.get("/cards/*", async (req, reply) => {
    const rawUrl = req.raw.url ?? "/cards/grid.png";
    const now = Date.now();
    const cached = cardCache.get(rawUrl);
    if (cached && cached.expiresAt > now) {
      reply.code(cached.status);
      if (cached.contentType) reply.header("content-type", cached.contentType);
      if (cached.cacheControl) reply.header("cache-control", cached.cacheControl);
      return reply.send(cached.body);
    }
    try {
      let pending = cardInflight.get(rawUrl);
      if (!pending) {
        const target = `${rendererBase}${rawUrl}`;
        pending = (async () => {
          const upstream = await fetch(target, { signal: AbortSignal.timeout(8_000) });
          const body = Buffer.from(await upstream.arrayBuffer());
          const entry: CachedCardResponse = {
            status: upstream.status,
            body,
            contentType: upstream.headers.get("content-type"),
            cacheControl: upstream.headers.get("cache-control"),
            expiresAt: Date.now() + CARD_CACHE_TTL_MS,
          };
          if (upstream.ok && body.length > 0 && body.length <= CARD_MAX_BYTES) {
            if (cardCache.size >= MAX_CARD_CACHE) {
              const oldestKey = cardCache.keys().next().value;
              if (oldestKey) cardCache.delete(oldestKey);
            }
            cardCache.set(rawUrl, entry);
          }
          return entry;
        })().finally(() => {
          cardInflight.delete(rawUrl);
        });
        cardInflight.set(rawUrl, pending);
      }
      const res = await pending;
      reply.code(res.status);
      if (res.contentType) reply.header("content-type", res.contentType);
      if (res.cacheControl) reply.header("cache-control", res.cacheControl);
      return reply.send(res.body);
    } catch {
      return reply.code(502).send({ ok: false, message: "Renderer xizmati ishlamayapti" });
    }
  });

  // Return clean JSON 404 for unknown API paths instead of SPA HTML
  app.all("/api/*", async (_req, reply) =>
    reply.code(404).send({ ok: false, code: "NOT_FOUND", message: "API endpoint topilmadi" }),
  );
  app.all("/v1/*", async (_req, reply) =>
    reply.code(404).send({ ok: false, code: "NOT_FOUND", message: "Lite rejimida /api/* dan foydalaning" }),
  );

  // Serve compiled Mini App static bundle from apps/miniapp/dist
  app.get("/*", async (req, reply) => {
    const rawPath = (req.raw.url ?? "/").split("?")[0] ?? "/";
    let decodedPath = "/";
    try {
      decodedPath = decodeURIComponent(rawPath);
    } catch {
      return reply.code(400).send("Bad path");
    }

    const indexPath = path.join(distDir, "index.html");
    const rel = decodedPath.replace(/^\/+/, "");
    const candidate = rel ? path.resolve(distDir, rel) : indexPath;
    const isInside = candidate === distDir || candidate.startsWith(`${distDir}${path.sep}`);
    const isAsset = rel.startsWith("assets/");
    const candidateExt = path.extname(candidate).toLowerCase();
    const candidateFile = isInside && rel ? readStaticCached(candidate, candidateExt, isAsset) : null;
    const filePath = candidateFile ? candidate : indexPath;
    const ext = candidateFile ? candidateExt : ".html";
    const asset = candidateFile ?? readStaticCached(indexPath, ".html", false);
    if (!asset) {
      return reply
        .code(503)
        .header("content-type", "text/plain; charset=utf-8")
        .send("Mini App build topilmadi. Avval: pnpm --filter @sa/miniapp build");
    }
    reply.header("content-type", MIME_TYPES[ext] ?? "application/octet-stream");
    if (filePath === indexPath) {
      reply.header("cache-control", "no-store, no-cache, must-revalidate");
    } else if (isAsset) {
      reply.header("cache-control", "public, max-age=31536000, immutable");
    } else {
      reply.header("cache-control", "public, max-age=300");
    }
    const acceptEnc = String(req.headers["accept-encoding"] ?? "");
    if (asset.gz && /\bgzip\b/i.test(acceptEnc)) {
      reply.header("content-encoding", "gzip");
      reply.header("vary", originHeaderVary(reply.getHeader("vary")));
      return reply.send(asset.gz);
    }
    return reply.send(asset.raw);
  });

  return app;
}
