import { Kafka, type Consumer, logLevel } from "kafkajs";
import type { EventEnvelope } from "@sa/contracts";
import type { Logger } from "@sa/observability";
import { parseEventEnvelope } from "../envelope.js";
import type { EventProducer } from "./client.js";
import { sendToDeadLetter } from "../dead-letter.js";

export type EventHandler = (envelope: EventEnvelope) => Promise<void>;

export interface ConsumerGroupOptions {
  brokersCsv: string;
  groupId: string;
  topics: string[];
  handler: EventHandler;
  dlqProducer: EventProducer;
  logger: Logger;
  maxRetries?: number;
}

export class EventConsumerRunner {
  private readonly consumer: Consumer;
  private readonly opts: ConsumerGroupOptions;

  constructor(opts: ConsumerGroupOptions) {
    this.opts = opts;
    const brokers = opts.brokersCsv
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const kafka = new Kafka({
      clientId: `sa-${opts.groupId}`,
      brokers,
      logLevel: logLevel.WARN,
    });
    this.consumer = kafka.consumer({ groupId: opts.groupId });
  }

  async start(): Promise<void> {
    await this.consumer.connect();
    for (const topic of this.opts.topics) {
      await this.consumer.subscribe({ topic, fromBeginning: false });
    }

    const maxRetries = this.opts.maxRetries ?? 3;

    await this.consumer.run({
      eachMessage: async ({ topic, message }) => {
        if (!message.value) return;
        const raw = message.value.toString("utf8");
        let envelope: EventEnvelope;
        try {
          envelope = parseEventEnvelope(raw);
        } catch (err) {
          this.opts.logger.error({ err, topic }, "Invalid event envelope JSON, skipping");
          return;
        }

        let lastErr: unknown;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
          try {
            await this.opts.handler(envelope);
            return;
          } catch (err) {
            lastErr = err;
            this.opts.logger.warn(
              { err, attempt, eventId: envelope.event_id, type: envelope.type },
              "Event handler failed, retrying",
            );
            await new Promise((r) => setTimeout(r, 150 * Math.pow(2, attempt - 1)));
          }
        }

        this.opts.logger.error(
          { err: lastErr, eventId: envelope.event_id, type: envelope.type },
          "Event exhausted retries, routing to DLQ",
        );
        await sendToDeadLetter(
          this.opts.dlqProducer,
          topic,
          this.opts.groupId,
          envelope,
          lastErr,
        );
      },
    });
  }

  async stop(): Promise<void> {
    await this.consumer.disconnect();
  }
}
