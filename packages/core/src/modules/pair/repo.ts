import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildPairComparedEvent } from "./events.js";

export async function savePairResultTx(
  db: DbClients,
  params: {
    campaignId: number;
    userA: string;
    userB: string;
    compatibilityPercent: number;
    matchedCount: number;
    totalCompared: number;
  },
): Promise<void> {
  const pool = db.router.getPoolForId(params.userA);
  const pairId = db.router.nextIdCoLocated(params.userA);

  await withTransaction(pool, async (client) => {
    await client.query(
      `INSERT INTO pair_results (pair_id, user_a, user_b, compatibility_percent, matched_count, total_compared)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (user_a, user_b) DO UPDATE SET
         compatibility_percent = EXCLUDED.compatibility_percent,
         matched_count = EXCLUDED.matched_count,
         total_compared = EXCLUDED.total_compared`,
      [
        pairId,
        params.userA,
        params.userB,
        params.compatibilityPercent,
        params.matchedCount,
        params.totalCompared,
      ],
    );

    const ev = buildPairComparedEvent({
      campaignId: params.campaignId,
      userA: params.userA,
      userB: params.userB,
      compatibilityPercent: params.compatibilityPercent,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });
}
