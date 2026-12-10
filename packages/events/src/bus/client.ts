import { Kafka, type Producer, logLevel } from "kafkajs";
import type { EventEnvelope } from "@sa/contracts";

export class EventProducer {
  private readonly producer: Producer;
  private connected = false;

  constructor(brokersCsv: string, clientId = "sirli-archa") {
    const brokers = brokersCsv
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const kafka = new Kafka({
      clientId,
      brokers,
      logLevel: logLevel.WARN,
    });
    this.producer = kafka.producer({
      allowAutoTopicCreation: true,
      idempotent: true,
    });
  }

  async connect(): Promise<void> {
    if (this.connected) return;
    await this.producer.connect();
    this.connected = true;
  }

  async publish(topic: string, key: string, envelope: EventEnvelope): Promise<void> {
    await this.connect();
    await this.producer.send({
      topic,
      messages: [
        {
          key,
          value: JSON.stringify(envelope),
          headers: {
            "x-event-type": envelope.type,
            "x-schema-version": String(envelope.schema_version),
          },
        },
      ],
    });
  }

  async publishRaw(topic: string, key: string, data: Record<string, unknown>): Promise<void> {
    await this.connect();
    await this.producer.send({
      topic,
      messages: [{ key, value: JSON.stringify(data) }],
    });
  }

  async disconnect(): Promise<void> {
    if (!this.connected) return;
    await this.producer.disconnect();
    this.connected = false;
  }
}
