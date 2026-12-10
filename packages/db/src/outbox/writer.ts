import type { PoolClient } from "pg";
import type { EventEnvelope } from "@sa/contracts";

export async function writeOutboxEvent(
  client: PoolClient,
  topic: string,
  partitionKey: string,
  envelope: EventEnvelope,
): Promise<void> {
  await client.query(
    `INSERT INTO outbox (event_id, topic, partition_key, payload, created_at)
     VALUES ($1, $2, $3, $4::jsonb, NOW())
     ON CONFLICT (event_id) DO NOTHING`,
    [envelope.event_id, topic, partitionKey, JSON.stringify(envelope)],
  );
}
