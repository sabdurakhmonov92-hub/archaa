import Fastify from "fastify";
import { createRedisClients } from "@sa/cache";
import { getEnv } from "@sa/config";
import { NotificationRequestedPayloadSchema, type EventEnvelope } from "@sa/contracts";
import { notificationsModule } from "@sa/core";
import { createDbClients } from "@sa/db";
import { EventConsumerRunner, EventProducer, Topics, claimEventProcessing } from "@sa/events";
import { createLogger, metricsRegistry, senderMessagesTotal } from "@sa/observability";
import { TelegramBotClient, TokenBucketLimiter, buildOpenAppKeyboard } from "@sa/telegram";

export interface QueuedOutboundMessage {
  priority: "P1" | "P2" | "P3";
  tgId: number;
  text: string;
  startParam?: string;
}

export class PriorityOutboundQueue {
  private readonly p1: QueuedOutboundMessage[] = [];
  private readonly p2: QueuedOutboundMessage[] = [];
  private readonly p3: QueuedOutboundMessage[] = [];

  push(msg: QueuedOutboundMessage): void {
    if (msg.priority === "P1") this.p1.push(msg);
    else if (msg.priority === "P2") this.p2.push(msg);
    else this.p3.push(msg);
  }

  pop(): QueuedOutboundMessage | undefined {
    return this.p1.shift() ?? this.p2.shift() ?? this.p3.shift();
  }

  size(): number {
    return this.p1.length + this.p2.length + this.p3.length;
  }
}

export async function deliverOutboundMessage(
  client: TelegramBotClient,
  limiter: TokenBucketLimiter,
  msg: QueuedOutboundMessage,
  miniappUrl: string,
): Promise<{ ok: boolean; status: string }> {
  await limiter.waitForSlot(msg.tgId);

  const res = await client.sendMessage({
    chat_id: msg.tgId,
    text: msg.text,
    reply_markup: buildOpenAppKeyboard("🎄 Sirli Archani ochish", miniappUrl, msg.startParam),
  });

  if (!res.ok && res.error_code === 429 && res.parameters?.retry_after) {
    const retryMs = Math.min(res.parameters.retry_after * 1000, 10_000);
    await new Promise((r) => setTimeout(r, retryMs));
    const retry = await client.sendMessage({
      chat_id: msg.tgId,
      text: msg.text,
      reply_markup: buildOpenAppKeyboard("🎄 Sirli Archani ochish", miniappUrl, msg.startParam),
    });
    senderMessagesTotal.inc({ priority: msg.priority, status: retry.ok ? "sent" : "failed" });
    return { ok: retry.ok, status: retry.ok ? "sent" : "rate_limited" };
  }

  senderMessagesTotal.inc({ priority: msg.priority, status: res.ok ? "sent" : "failed" });
  return { ok: res.ok, status: res.ok ? "sent" : res.description ?? "failed" };
}

async function main() {
  const env = getEnv();
  const logger = createLogger("sa-sender");
  const db = createDbClients(process.env);
  const redis = createRedisClients(env.REDIS_CACHE_URL, env.REDIS_STATE_URL);
  const tgClient = new TelegramBotClient(env.BOT_TOKEN);
  const limiter = new TokenBucketLimiter(env.SENDER_MODE);
  const queue = new PriorityOutboundQueue();
  const dlqProducer = new EventProducer(env.REDPANDA_BROKERS, "sa-sender-dlq");

  let running = true;

  const drainLoop = async () => {
    while (running) {
      const next = queue.pop();
      if (!next) {
        await new Promise((r) => setTimeout(r, 50));
        continue;
      }
      if (
        next.priority !== "P1" &&
        notificationsModule.isTashkentQuietHours(new Date(), env.QUIET_HOURS_START, env.QUIET_HOURS_END)
      ) {
        senderMessagesTotal.inc({ priority: next.priority, status: "quiet_hours_skipped" });
        continue;
      }
      try {
        await deliverOutboundMessage(tgClient, limiter, next, env.MINIAPP_URL);
      } catch (err) {
        logger.error({ err, tgId: next.tgId }, "Outbound Telegram delivery error");
        senderMessagesTotal.inc({ priority: next.priority, status: "error" });
      }
    }
  };

  const consumer = new EventConsumerRunner({
    brokersCsv: env.REDPANDA_BROKERS,
    groupId: "sender-notifications",
    topics: [Topics.NOTIFICATION_EVENTS],
    dlqProducer,
    logger,
    handler: async (envelope: EventEnvelope) => {
      if (envelope.type !== "NotificationRequested") return;
      const pool = db.router.getPoolForId(envelope.actor_id);
      const claimed = await claimEventProcessing(
        redis.state,
        pool,
        envelope.event_id,
        "sender-notifications",
      );
      if (!claimed) return;

      const payload = NotificationRequestedPayloadSchema.parse(envelope.payload);
      const text = notificationsModule.renderNotificationText(
        payload.template,
        payload.lang,
        payload.vars,
      );
      queue.push({
        priority: payload.priority,
        tgId: payload.tg_id,
        text,
      });
    },
  });

  const app = Fastify({ logger: false });
  app.get("/healthz", async () => ({ ok: true, role: "sender", queueDepth: queue.size() }));
  app.get("/metrics", async (_req, reply) => {
    reply.header("content-type", metricsRegistry.contentType);
    return reply.send(await metricsRegistry.metrics());
  });

  const port = Number(process.env.PORT ?? 3003);
  await app.listen({ port, host: "0.0.0.0" });
  logger.info({ port, mode: env.SENDER_MODE }, "Sirli Archa Sender listening");

  void drainLoop();
  await consumer.start();

  const shutdown = async () => {
    running = false;
    await consumer.stop();
    await app.close();
    await dlqProducer.disconnect();
    await Promise.allSettled([db.close(), redis.close()]);
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

if (process.argv[1]?.endsWith("server.js") || process.argv[1]?.endsWith("server.ts")) {
  main().catch((err) => {
    console.error("Sender fatal error:", err);
    process.exit(1);
  });
}
