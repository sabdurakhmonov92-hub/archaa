import type { EventEnvelope } from "@sa/contracts";
import type { EventProducer } from "./bus/client.js";
import { Topics } from "./topics.js";

export async function sendToDeadLetter(
  producer: EventProducer,
  sourceTopic: string,
  consumerGroup: string,
  envelope: EventEnvelope,
  error: unknown,
): Promise<void> {
  const message = error instanceof Error ? error.message : String(error);
  await producer.publishRaw(Topics.DLQ_EVENTS, envelope.actor_id, {
    sourceTopic,
    consumerGroup,
    failedAt: new Date().toISOString(),
    error: message,
    envelope,
  });
}
