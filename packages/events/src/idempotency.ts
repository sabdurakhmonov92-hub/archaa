import type { Redis } from "ioredis";
import type { Pool } from "pg";
import { RedisKeys } from "@sa/cache";

/**
 * Two-layer idempotency:
 * 1. Fast Redis SETNX check (24h TTL)
 * 2. Durable PostgreSQL processed_events unique constraint
 */
export async function claimEventProcessing(
  stateRedis: Redis,
  pool: Pool,
  eventId: string,
  consumerGroup: string,
): Promise<boolean> {
  const redisKey = RedisKeys.eventIdempotency(`${consumerGroup}:${eventId}`);
  const acquired = await stateRedis.set(redisKey, "1", "EX", 86400, "NX");
  if (acquired !== "OK") {
    return false;
  }

  const res = await pool.query(
    `INSERT INTO processed_events (event_id, consumer_group, processed_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (event_id) DO NOTHING
     RETURNING event_id`,
    [eventId, consumerGroup],
  );
  return (res.rowCount ?? 0) > 0;
}
