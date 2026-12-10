import Fastify, { type FastifyInstance } from "fastify";
import { RedisKeys, createRedisClients } from "@sa/cache";
import { getEnv, type BaseEnv } from "@sa/config";
import { EventProducer, Topics } from "@sa/events";
import { createLogger, metricsRegistry, type Logger } from "@sa/observability";
import { verifyWebhookSecretToken } from "@sa/security";
import { buildInlineGreetingResults, createGrammyBot, syncBotMenuButton } from "./bot.js";

export interface TelegramUpdateBody {
  update_id: number;
  inline_query?: {
    id: string;
    query: string;
    from: { id: number; first_name: string };
  };
  pre_checkout_query?: {
    id: string;
    from: { id: number };
    currency: string;
    total_amount: number;
    invoice_payload: string;
  };
  message?: {
    chat: { id: number; type: string; title?: string };
    from?: { id: number; first_name: string; username?: string; language_code?: string };
    text?: string;
    successful_payment?: {
      currency: string;
      total_amount: number;
      invoice_payload: string;
      telegram_payment_charge_id: string;
    };
  };
  [key: string]: unknown;
}

export interface GatewayDeps {
  env?: BaseEnv;
  redisState?: { set: (k: string, v: string, ex: string, ttl: number, nx: string) => Promise<string | null> };
  producer?: { publishRaw: (topic: string, key: string, data: Record<string, unknown>) => Promise<void> };
}

export function buildBotGatewayApp(deps: GatewayDeps = {}): {
  app: FastifyInstance;
  bot: ReturnType<typeof createGrammyBot>;
  logger: Logger;
  close: () => Promise<void>;
} {
  const env = deps.env ?? getEnv();
  const logger = createLogger("sa-bot-gateway");
  const bot = createGrammyBot(env);

  const redis = deps.redisState ? null : createRedisClients(env.REDIS_CACHE_URL, env.REDIS_STATE_URL);
  const stateRedis = deps.redisState ?? redis!.state;
  const producer = deps.producer ?? new EventProducer(env.REDPANDA_BROKERS, "sa-bot-gateway");

  const app = Fastify({ logger: false, bodyLimit: 1024 * 1024 });

  app.get("/healthz", async () => ({ ok: true, role: "bot-gateway" }));

  app.get("/metrics", async (_req, reply) => {
    reply.header("content-type", metricsRegistry.contentType);
    return reply.send(await metricsRegistry.metrics());
  });

  app.post("/webhook", async (req, reply) => {
    const secret = req.headers["x-telegram-bot-api-secret-token"] as string | undefined;
    if (!verifyWebhookSecretToken(secret, env.WEBHOOK_SECRET)) {
      return reply.code(401).send({ ok: false, error: "Invalid webhook secret" });
    }

    const update = req.body as TelegramUpdateBody;
    if (!update || typeof update.update_id !== "number") {
      return reply.code(400).send({ ok: false, error: "Malformed update" });
    }

    // Deduplicate update_id across retries
    const dedupeKey = RedisKeys.tgUpdateDedupe(update.update_id);
    const acquired = await stateRedis.set(dedupeKey, "1", "EX", 3600, "NX");
    if (acquired !== "OK") {
      return reply.send({ ok: true, duplicate: true });
    }

    // Synchronous inline query & pre-checkout fast path
    if (update.inline_query) {
      const results = buildInlineGreetingResults(update.inline_query.query, env);
      try {
        await bot.api.answerInlineQuery(update.inline_query.id, results, { cache_time: 60 });
      } catch (err) {
        logger.warn({ err, updateId: update.update_id }, "Inline query answer failed");
      }
      return reply.send({ ok: true, mode: "inline" });
    }

    if (update.pre_checkout_query) {
      try {
        await bot.api.answerPreCheckoutQuery(update.pre_checkout_query.id, true);
      } catch (err) {
        logger.warn({ err, updateId: update.update_id }, "Pre-checkout answer failed");
      }
      return reply.send({ ok: true, mode: "pre_checkout" });
    }

    // Async publish to Redpanda <200ms ACK
    const partitionKey = String(
      update.message?.chat?.id ?? update.message?.from?.id ?? update.update_id,
    );
    await producer.publishRaw(Topics.BOT_EVENTS, partitionKey, update as Record<string, unknown>);
    return reply.send({ ok: true });
  });

  return {
    app,
    bot,
    logger,
    close: async () => {
      await app.close();
      if (redis) await redis.close();
      if (!deps.producer && "disconnect" in producer) {
        await (producer as EventProducer).disconnect();
      }
    },
  };
}

if (process.argv[1]?.endsWith("server.js") || process.argv[1]?.endsWith("server.ts")) {
  const env = getEnv();
  const port = Number(process.env.PORT ?? 3001);
  const { app, bot, logger, close } = buildBotGatewayApp({ env });

  app
    .listen({ port, host: "0.0.0.0" })
    .then(async () => {
      logger.info({ port }, "Sirli Archa Bot Gateway listening");
      if (
        process.env.BOT_POLLING === "1" &&
        !env.BOT_TOKEN.includes("REPLACE") &&
        !env.BOT_TOKEN.includes("placeholder")
      ) {
        syncBotMenuButton(bot, env).catch((err) => logger.warn({ err }, "Failed to sync menu button"));
        bot.start().catch((err) => logger.error({ err }, "Bot polling error"));
      }
    })
    .catch((err) => {
      logger.error({ err }, "Bot Gateway failed to start");
      process.exit(1);
    });

  const shutdown = async () => {
    await bot.stop().catch(() => undefined);
    await close();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
