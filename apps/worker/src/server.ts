import Fastify from "fastify";
import { Kafka, logLevel } from "kafkajs";
import { createRedisClients } from "@sa/cache";
import { getEnv } from "@sa/config";
import {
  GuessDonePayloadSchema,
  PurchaseDonePayloadSchema,
  ReferralCountedPayloadSchema,
  type EventEnvelope,
} from "@sa/contracts";
import {
  circleModule,
  identityModule,
  notificationsModule,
  paymentsModule,
  teamsModule,
  type CoreContext,
} from "@sa/core";
import { createDbClients, relayOutboxBatch } from "@sa/db";
import { EventConsumerRunner, EventProducer, Topics, claimEventProcessing } from "@sa/events";
import { createLogger, metricsRegistry } from "@sa/observability";
import { IdentityVaultClient } from "@sa/security";

export async function processDomainEvent(ctx: CoreContext, envelope: EventEnvelope): Promise<void> {
  const pool = ctx.db.router.getPoolForId(envelope.actor_id);
  const claimed = await claimEventProcessing(
    ctx.redis.state,
    pool,
    envelope.event_id,
    "worker-domain",
  );
  if (!claimed) return;

  switch (envelope.type) {
    case "GuessDone": {
      const p = GuessDonePayloadSchema.parse(envelope.payload);
      await circleModule.recomputeCircleProgress(ctx, p.owner_id);
      await teamsModule.addScoreToUserTeams(ctx.db, p.owner_id, 5).catch(() => undefined);
      break;
    }
    case "ReferralCounted": {
      const p = ReferralCountedPayloadSchema.parse(envelope.payload);
      await circleModule.recomputeCircleProgress(ctx, p.inviter_id);
      if (p.parent_inviter_id) {
        await circleModule.recomputeCircleProgress(ctx, p.parent_inviter_id);
      }
      break;
    }
    case "PurchaseDone": {
      const p = PurchaseDonePayloadSchema.parse(envelope.payload);
      await identityModule.invalidateBootstrapCache(ctx, p.user_id);
      break;
    }
    default:
      ctx.logger.debug({ type: envelope.type, eventId: envelope.event_id }, "Event processed");
  }
}

export async function processRawBotUpdate(
  ctx: CoreContext,
  rawUpdate: {
    update_id: number;
    message?: {
      chat: { id: number; type: string; title?: string };
      from?: { id: number; first_name: string; last_name?: string; username?: string; language_code?: string; is_premium?: boolean };
      text?: string;
      successful_payment?: {
        total_amount: number;
        invoice_payload: string;
        telegram_payment_charge_id: string;
      };
    };
  },
): Promise<void> {
  const msg = rawUpdate.message;
  if (!msg?.from) return;

  const lang = msg.from.language_code?.startsWith("ru") ? "ru" : "uz";
  const name = [msg.from.first_name, msg.from.last_name].filter(Boolean).join(" ").trim() || "Mehmon";
  const { user } = await identityModule.upsertUserFromTelegram(ctx.db, 2027, {
    tgId: msg.from.id,
    name,
    username: msg.from.username ?? null,
    lang,
    isPremium: Boolean(msg.from.is_premium),
  });

  if (msg.successful_payment) {
    try {
      const payload = JSON.parse(msg.successful_payment.invoice_payload) as {
        uid?: string;
        sku?: string;
      };
      await paymentsModule.handleStarsPaymentWebhook(ctx, {
        update_id: rawUpdate.update_id,
        charge_id: msg.successful_payment.telegram_payment_charge_id,
        uid: payload.uid ?? user.userId,
        sku: payload.sku ?? "atlas",
        stars: msg.successful_payment.total_amount,
      });
    } catch (err) {
      ctx.logger.error({ err, updateId: rawUpdate.update_id }, "Failed processing Stars payment");
    }
  }

  if (msg.text?.startsWith("/start")) {
    await notificationsModule.dispatchNotification(ctx, {
      userId: user.userId,
      tgId: msg.from.id,
      priority: "P1",
      template: "welcome",
      lang,
      vars: { name },
    });
  }
}

async function main() {
  const env = getEnv();
  const logger = createLogger("sa-worker");
  const db = createDbClients(process.env);
  const redis = createRedisClients(env.REDIS_CACHE_URL, env.REDIS_STATE_URL);
  const vault = new IdentityVaultClient(db.vault, env.VAULT_MASTER_KEY);
  const ctx: CoreContext = { db, redis, env, logger, vault };

  const outboxProducer = new EventProducer(env.REDPANDA_BROKERS, "sa-outbox-relay");
  const dlqProducer = new EventProducer(env.REDPANDA_BROKERS, "sa-worker-dlq");

  let running = true;
  const runOutboxLoop = async () => {
    while (running) {
      let totalPublished = 0;
      for (const pool of db.router.getAllPools()) {
        try {
          totalPublished += await relayOutboxBatch(pool, outboxProducer, logger, 100);
        } catch (err) {
          logger.error({ err }, "Outbox batch relay error");
        }
      }
      if (totalPublished === 0) {
        await new Promise((r) => setTimeout(r, 300));
      }
    }
  };

  const domainConsumer = new EventConsumerRunner({
    brokersCsv: env.REDPANDA_BROKERS,
    groupId: "worker-domain",
    topics: [
      Topics.QUIZ_EVENTS,
      Topics.LETTER_EVENTS,
      Topics.CIRCLE_EVENTS,
      Topics.SOCIAL_EVENTS,
      Topics.PAYMENT_EVENTS,
      Topics.MODERATION_EVENTS,
    ],
    dlqProducer,
    logger,
    handler: (envlp) => processDomainEvent(ctx, envlp),
  });

  const brokers = env.REDPANDA_BROKERS.split(",").map((s) => s.trim()).filter(Boolean);
  const botKafka = new Kafka({ clientId: "sa-worker-bot", brokers, logLevel: logLevel.WARN });
  const botConsumer = botKafka.consumer({ groupId: "worker-bot-updates" });

  const app = Fastify({ logger: false });
  app.get("/healthz", async () => ({ ok: true, role: "worker" }));
  app.get("/metrics", async (_req, reply) => {
    reply.header("content-type", metricsRegistry.contentType);
    return reply.send(await metricsRegistry.metrics());
  });

  const port = Number(process.env.PORT ?? 3002);
  await app.listen({ port, host: "0.0.0.0" });
  logger.info({ port }, "Sirli Archa Worker listening");

  void runOutboxLoop();
  await domainConsumer.start();
  await botConsumer.connect();
  await botConsumer.subscribe({ topic: Topics.BOT_EVENTS, fromBeginning: false });
  await botConsumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) return;
      try {
        const raw = JSON.parse(message.value.toString("utf8"));
        await processRawBotUpdate(ctx, raw);
      } catch (err) {
        logger.error({ err }, "Failed handling raw bot update");
      }
    },
  });

  const shutdown = async () => {
    running = false;
    await Promise.allSettled([
      domainConsumer.stop(),
      botConsumer.disconnect(),
      outboxProducer.disconnect(),
      dlqProducer.disconnect(),
      app.close(),
      db.close(),
      redis.close(),
    ]);
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

if (process.argv[1]?.endsWith("server.js") || process.argv[1]?.endsWith("server.ts")) {
  main().catch((err) => {
    console.error("Worker fatal error:", err);
    process.exit(1);
  });
}
