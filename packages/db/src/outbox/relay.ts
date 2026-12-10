import type { Pool } from "pg";
import type { EventEnvelope } from "@sa/contracts";
import type { Logger } from "@sa/observability";

export interface OutboxPublisher {
  publish(topic: string, key: string, envelope: EventEnvelope): Promise<void>;
}

interface OutboxRow {
  event_id: string;
  topic: string;
  partition_key: string;
  payload: EventEnvelope;
}

export async function relayOutboxBatch(
  pool: Pool,
  publisher: OutboxPublisher,
  logger: Logger,
  batchSize = 100,
): Promise<number> {
  const res = await pool.query<OutboxRow>(
    `SELECT event_id, topic, partition_key, payload
     FROM outbox
     WHERE published_at IS NULL
     ORDER BY created_at ASC
     LIMIT $1`,
    [batchSize],
  );

  if (res.rows.length === 0) return 0;

  const publishedIds: string[] = [];
  for (const row of res.rows) {
    try {
      await publisher.publish(row.topic, row.partition_key, row.payload);
      publishedIds.push(row.event_id);
    } catch (err) {
      logger.error({ err, eventId: row.event_id, topic: row.topic }, "Outbox relay failed");
    }
  }

  if (publishedIds.length > 0) {
    await pool.query(
      `UPDATE outbox SET published_at = NOW() WHERE event_id = ANY($1::uuid[])`,
      [publishedIds],
    );
  }

  return publishedIds.length;
}
