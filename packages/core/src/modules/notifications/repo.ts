import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildNotificationRequestedEvent } from "./events.js";
import type { NotificationDispatchInput } from "./types.js";

export async function enqueueNotificationOutbox(
  db: DbClients,
  campaignId: number,
  input: NotificationDispatchInput,
): Promise<void> {
  const pool = db.router.getPoolForId(input.userId);
  await withTransaction(pool, async (client) => {
    const ev = buildNotificationRequestedEvent({
      campaignId,
      ...input,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });
}

export async function logNotificationDispatch(
  db: DbClients,
  userId: string,
  kind: string,
  priority: string,
): Promise<void> {
  const pool = db.router.getPoolForId(userId);
  const id = db.router.nextIdCoLocated(userId);
  await pool.query(
    `INSERT INTO notification_log (id, user_id, kind, priority, sent_at)
     VALUES ($1, $2, $3, $4, NOW())`,
    [id, userId, kind, priority],
  );
}
