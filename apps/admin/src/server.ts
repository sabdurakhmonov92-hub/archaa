import { timingSafeEqual } from "node:crypto";
import Fastify from "fastify";
import { createRedisClients } from "@sa/cache";
import { getEnv, type BaseEnv } from "@sa/config";
import {
  AdminCampaignUpdateSchema,
  AdminFlagUpdateSchema,
  AppError,
} from "@sa/contracts";
import {
  campaignsModule,
  moderationModule,
  type CoreContext,
} from "@sa/core";
import { createDbClients } from "@sa/db";
import { createLogger, metricsRegistry } from "@sa/observability";
import { IdentityVaultClient } from "@sa/security";
import { verifyTotpCode } from "./totp.js";

const ADMIN_HTML = `<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Sirli Archa — Admin & Moderation Console</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #061A17; color: #F1F5F9; margin: 0; padding: 24px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 16px; max-width: 1200px; margin: 0 auto; }
    .card { background: #0B2B26; border: 1px solid #1E4D45; border-radius: 14px; padding: 18px; }
    h1, h2 { color: #F5C451; margin-top: 0; }
    button { background: #F5C451; color: #061A17; border: 0; border-radius: 8px; padding: 8px 14px; font-weight: 700; cursor: pointer; }
    button.danger { background: #E11D48; color: #fff; }
    input, select { background: #041210; color: #fff; border: 1px solid #2A5C53; border-radius: 8px; padding: 8px; width: 100%; box-sizing: border-box; margin: 6px 0 12px; }
    pre { background: #041210; padding: 10px; border-radius: 8px; overflow: auto; max-height: 260px; font-size: 12px; }
  </style>
</head>
<body>
  <div style="max-width:1200px;margin:0 auto 20px;display:flex;justify-content:space-between;align-items:center;">
    <h1>🎄 Sirli Archa Admin Console</h1>
    <span>Dual-Control • L0–L3 Degradation • Vault Audit</span>
  </div>
  <div class="grid">
    <div class="card">
      <h2>L0–L3 Degradation & Feature Flags</h2>
      <label>Degradation Level</label>
      <select id="degLevel">
        <option value="L0">L0 — Normal (All features)</option>
        <option value="L1">L1 — High Load (Relaxed cache)</option>
        <option value="L2">L2 — Surge (Greetings/Groups paused)</option>
        <option value="L3">L3 — Emergency (Core Quiz & Letters only)</option>
      </select>
      <button onclick="updateFlags()">Apply Level</button>
      <pre id="flagsOut">Loading...</pre>
    </div>
    <div class="card">
      <h2>Campaign Lifecycle Override</h2>
      <select id="phase">
        <option value="open">open (Dec 20–31)</option>
        <option value="pre_midnight">pre_midnight (Dec 31 23:00 Freeze)</option>
        <option value="midnight_unlock">midnight_unlock (Jan 1 00:00 Reveal)</option>
        <option value="post_holiday">post_holiday</option>
      </select>
      <button onclick="updatePhase()">Set Campaign Phase</button>
      <pre id="phaseOut">Loading...</pre>
    </div>
    <div class="card">
      <h2>Dual-Control Identity Vault Reveal</h2>
      <input id="capsuleId" placeholder="Capsule ID" />
      <input id="secondApprover" placeholder="Second Approver Admin ID" />
      <input id="reason" placeholder="Legal / Abuse Case Reason (min 10 chars)" />
      <input id="totp" placeholder="6-digit TOTP 2FA Code (prod)" />
      <button class="danger" onclick="revealVault()">Audit & Reveal Sender</button>
      <pre id="vaultOut">Requires two distinct moderators.</pre>
    </div>
    <div class="card">
      <h2>Open Moderation Queue</h2>
      <button onclick="loadReports()">Refresh Reports</button>
      <pre id="reportsOut">Loading...</pre>
    </div>
  </div>
<script>
async function refresh() {
  const f = await fetch('/api/flags').then(r => r.json());
  document.getElementById('flagsOut').textContent = JSON.stringify(f, null, 2);
  document.getElementById('degLevel').value = f.degradationLevel || 'L0';
  const r = await fetch('/api/reports').then(r => r.json());
  document.getElementById('reportsOut').textContent = JSON.stringify(r, null, 2);
}
async function updateFlags() {
  const res = await fetch('/api/flags', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ degradationLevel: document.getElementById('degLevel').value })
  }).then(r => r.json());
  document.getElementById('flagsOut').textContent = JSON.stringify(res, null, 2);
}
async function updatePhase() {
  const res = await fetch('/api/campaign', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ phase: document.getElementById('phase').value })
  }).then(r => r.json());
  document.getElementById('phaseOut').textContent = JSON.stringify(res, null, 2);
}
async function revealVault() {
  const res = await fetch('/api/vault/reveal', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-admin-totp': document.getElementById('totp').value
    },
    body: JSON.stringify({
      capsuleId: document.getElementById('capsuleId').value,
      secondApproverId: document.getElementById('secondApprover').value,
      reason: document.getElementById('reason').value
    })
  }).then(r => r.json());
  document.getElementById('vaultOut').textContent = JSON.stringify(res, null, 2);
}
async function loadReports() { await refresh(); }
refresh();
</script>
</body>
</html>`;

export function checkBasicAuth(
  authHeader: string | undefined,
  env: BaseEnv,
): string | null {
  if (!authHeader?.startsWith("Basic ")) return null;
  const decoded = Buffer.from(authHeader.slice(6), "base64").toString("utf8");
  const idx = decoded.indexOf(":");
  if (idx <= 0) return null;
  const user = decoded.slice(0, idx);
  const pass = decoded.slice(idx + 1);
  const uMatch =
    user.length === env.ADMIN_BASIC_USER.length &&
    timingSafeEqual(Buffer.from(user), Buffer.from(env.ADMIN_BASIC_USER));
  const pMatch =
    pass.length === env.ADMIN_BASIC_PASS.length &&
    timingSafeEqual(Buffer.from(pass), Buffer.from(env.ADMIN_BASIC_PASS));
  return uMatch && pMatch ? user : null;
}

export function buildAdminApp(options: { ctx?: CoreContext; env?: BaseEnv } = {}) {
  const env = options.env ?? getEnv();
  const logger = createLogger("sa-admin");
  const ownResources = !options.ctx;
  const ctx: CoreContext =
    options.ctx ??
    (() => {
      const db = createDbClients(process.env);
      const redis = createRedisClients(env.REDIS_CACHE_URL, env.REDIS_STATE_URL);
      const vault = new IdentityVaultClient(db.vault, env.VAULT_MASTER_KEY);
      return { db, redis, env, logger, vault };
    })();

  const app = Fastify({ logger: false });

  app.get("/healthz", async () => ({ ok: true, role: "admin" }));
  app.get("/metrics", async (_req, reply) => {
    reply.header("content-type", metricsRegistry.contentType);
    return reply.send(await metricsRegistry.metrics());
  });

  app.addHook("preHandler", async (req, reply) => {
    if (req.url === "/healthz" || req.url === "/metrics") return;
    const actor = checkBasicAuth(req.headers.authorization, env);
    if (!actor) {
      reply.header("WWW-Authenticate", 'Basic realm="Sirli Archa Admin"');
      return reply.code(401).send({ code: "UNAUTHORIZED", message: "Admin auth required" });
    }
    (req as typeof req & { adminActor?: string }).adminActor = actor;
  });

  app.get("/", async (_req, reply) => {
    reply.header("content-type", "text/html; charset=utf-8");
    return reply.send(ADMIN_HTML);
  });

  app.get("/api/flags", async () => campaignsModule.getEffectiveSystemFlags(ctx));

  app.post("/api/flags", async (req) => {
    const body = AdminFlagUpdateSchema.parse(req.body);
    return campaignsModule.updateSystemFlags(ctx, body);
  });

  app.post("/api/campaign", async (req) => {
    const body = AdminCampaignUpdateSchema.parse(req.body);
    const current = await campaignsModule.getCurrentCampaignState(ctx);
    return campaignsModule.setCampaignPhase(ctx, current.campaignId, body.phase);
  });

  app.get("/api/reports", async () => {
    const items = await moderationModule.getModerationQueue(ctx, 50);
    return { items };
  });

  app.post("/api/reports/:id/resolve", async (req) => {
    const actor = (req as typeof req & { adminActor?: string }).adminActor ?? "admin";
    const { id } = req.params as { id: string };
    return moderationModule.resolveModerationReport(ctx, id, actor, req.body);
  });

  app.post("/api/vault/reveal", async (req) => {
    if (env.NODE_ENV === "production") {
      const totp = req.headers["x-admin-totp"] as string | undefined;
      if (!totp || !verifyTotpCode(env.ADMIN_TOTP_SECRET, totp)) {
        throw new AppError("UNAUTHORIZED", "Valid 2FA TOTP required for vault reveal", 401);
      }
    }
    const actor = (req as typeof req & { adminActor?: string }).adminActor ?? "admin";
    return moderationModule.dualControlRevealSender(ctx, actor, req.body);
  });

  app.get("/api/audit-log", async () => {
    const res = await ctx.db.global.query(
      `SELECT id, actor_id, action, target_type, target_id, reason, metadata, created_at
       FROM audit_log ORDER BY created_at DESC LIMIT 100`,
    );
    return { items: res.rows };
  });

  app.setErrorHandler((err, _req, reply) => {
    if (err instanceof AppError) {
      return reply.code(err.statusCode).send({ code: err.code, message: err.message });
    }
    return reply.code(400).send({
      code: "BAD_REQUEST",
      message: err instanceof Error ? err.message : "Bad request",
    });
  });

  return {
    app,
    close: async () => {
      await app.close();
      if (ownResources) {
        await Promise.allSettled([ctx.db.close(), ctx.redis.close()]);
      }
    },
  };
}

if (process.argv[1]?.endsWith("server.js") || process.argv[1]?.endsWith("server.ts")) {
  const env = getEnv();
  const port = Number(process.env.PORT ?? 3006);
  const { app, close } = buildAdminApp({ env });
  app.listen({ port, host: "0.0.0.0" }).then(() => {
    console.log(`Sirli Archa Admin listening on ${port}`);
  });
  process.on("SIGINT", async () => {
    await close();
    process.exit(0);
  });
}
