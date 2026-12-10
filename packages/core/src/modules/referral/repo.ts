import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildReferralCountedEvent } from "./events.js";

export async function findInviterForUser(
  db: DbClients,
  inviteeId: string,
): Promise<{ inviterId: string; parentInviterId: string | null; depth: number } | null> {
  const pool = db.router.getPoolForId(inviteeId);
  const res = await pool.query<{
    inviter_id: string;
    parent_inviter_id: string | null;
    depth: number;
  }>(
    `SELECT inviter_id::text, parent_inviter_id::text, depth
     FROM referrals
     WHERE invitee_id = $1`,
    [inviteeId],
  );
  const row = res.rows[0];
  if (!row) return null;
  return {
    inviterId: row.inviter_id,
    parentInviterId: row.parent_inviter_id,
    depth: row.depth,
  };
}

export async function insertReferralRecord(
  db: DbClients,
  params: {
    campaignId: number;
    inviterId: string;
    parentInviterId: string | null;
    inviteeId: string;
    depth: number;
  },
): Promise<boolean> {
  const inviteePool = db.router.getPoolForId(params.inviteeId);
  const refId = db.router.nextIdCoLocated(params.inviteeId);

  const inserted = await withTransaction(inviteePool, async (client) => {
    const res = await client.query<{ ref_id: string }>(
      `INSERT INTO referrals (ref_id, inviter_id, parent_inviter_id, invitee_id, counted, depth)
       VALUES ($1, $2, $3, $4, TRUE, $5)
       ON CONFLICT (invitee_id) DO NOTHING
       RETURNING ref_id::text`,
      [refId, params.inviterId, params.parentInviterId, params.inviteeId, params.depth],
    );
    if ((res.rowCount ?? 0) === 0) {
      return false;
    }

    const ev = buildReferralCountedEvent({
      campaignId: params.campaignId,
      inviterId: params.inviterId,
      parentInviterId: params.parentInviterId,
      inviteeId: params.inviteeId,
      depth: params.depth,
      counted: true,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
    return true;
  });

  if (inserted) {
    // Also mirror on inviter's shard if inviter is on a different pool so inviter's stats query is local
    const inviterPool = db.router.getPoolForId(params.inviterId);
    if (inviterPool !== inviteePool) {
      await inviterPool.query(
        `INSERT INTO referrals (ref_id, inviter_id, parent_inviter_id, invitee_id, counted, depth)
         VALUES ($1, $2, $3, $4, TRUE, $5)
         ON CONFLICT (invitee_id) DO NOTHING`,
        [refId, params.inviterId, params.parentInviterId, params.inviteeId, params.depth],
      );
    }
  }

  return inserted;
}

export async function getReferralCountsForInviter(
  db: DbClients,
  inviterId: string,
): Promise<{ directCount: number; networkCount: number }> {
  const pool = db.router.getPoolForId(inviterId);
  const [directRes, netRes] = await Promise.all([
    pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM referrals WHERE inviter_id = $1 AND counted = TRUE`,
      [inviterId],
    ),
    pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM referrals WHERE parent_inviter_id = $1 AND counted = TRUE`,
      [inviterId],
    ),
  ]);
  return {
    directCount: Number(directRes.rows[0]?.cnt ?? 0),
    networkCount: Number(netRes.rows[0]?.cnt ?? 0),
  };
}
