import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildModerationFlaggedEvent } from "./events.js";
import type { ReportRecord } from "./types.js";

export async function insertReportTx(
  db: DbClients,
  params: {
    campaignId: number;
    reporterId: string;
    targetType: string;
    targetId: string;
    reason: string;
    comment?: string;
  },
): Promise<string> {
  const pool = db.router.getPoolForId(params.targetId);
  const reportId = db.router.nextIdCoLocated(params.targetId);

  await withTransaction(pool, async (client) => {
    await client.query(
      `INSERT INTO reports (report_id, reporter_id, target_type, target_id, reason, comment, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'open')`,
      [
        reportId,
        params.reporterId,
        params.targetType,
        params.targetId,
        params.reason,
        params.comment ?? null,
      ],
    );

    const ev = buildModerationFlaggedEvent({
      campaignId: params.campaignId,
      reportId,
      actorId: params.reporterId,
      targetType: params.targetType,
      targetId: params.targetId,
      reason: params.reason,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });

  return reportId;
}

export async function insertBlockRow(
  db: DbClients,
  blockerId: string,
  blockedId: string,
): Promise<void> {
  const pool = db.router.getPoolForId(blockerId);
  await pool.query(
    `INSERT INTO blocks (blocker_id, blocked_id, created_at)
     VALUES ($1, $2, NOW())
     ON CONFLICT (blocker_id, blocked_id) DO NOTHING`,
    [blockerId, blockedId],
  );
}

export async function checkBlockExists(
  db: DbClients,
  blockerId: string,
  blockedId: string,
): Promise<boolean> {
  const pool = db.router.getPoolForId(blockerId);
  const res = await pool.query(
    `SELECT 1 FROM blocks WHERE blocker_id = $1 AND blocked_id = $2 LIMIT 1`,
    [blockerId, blockedId],
  );
  return res.rows.length > 0;
}

export async function fetchOpenReportsAcrossShards(
  db: DbClients,
  limit = 50,
): Promise<ReportRecord[]> {
  const results: ReportRecord[] = [];
  for (const pool of db.router.getAllPools()) {
    const res = await pool.query<{
      report_id: string;
      reporter_id: string;
      target_type: string;
      target_id: string;
      reason: string;
      comment: string | null;
      status: string;
      resolved_by: string | null;
      created_at: Date;
    }>(
      `SELECT report_id::text, reporter_id::text, target_type, target_id::text, reason, comment, status, resolved_by, created_at
       FROM reports
       WHERE status = 'open'
       ORDER BY created_at ASC
       LIMIT $1`,
      [limit],
    );
    for (const r of res.rows) {
      results.push({
        reportId: r.report_id,
        reporterId: r.reporter_id,
        targetType: r.target_type,
        targetId: r.target_id,
        reason: r.reason,
        comment: r.comment,
        status: r.status,
        resolvedBy: r.resolved_by,
        createdAt: r.created_at.toISOString(),
      });
    }
  }
  return results.slice(0, limit);
}

export async function resolveReportOnShard(
  db: DbClients,
  reportId: string,
  decision: "approve" | "block" | "dismiss",
  adminActor: string,
): Promise<void> {
  const pool = db.router.getPoolForId(reportId);
  await withTransaction(pool, async (client) => {
    const res = await client.query<{ target_type: string; target_id: string }>(
      `UPDATE reports
       SET status = $2, resolved_by = $3
       WHERE report_id = $1
       RETURNING target_type, target_id::text`,
      [reportId, decision === "dismiss" ? "dismissed" : "resolved", adminActor],
    );
    const row = res.rows[0];
    if (row && row.target_type === "capsule") {
      const nextStatus = decision === "block" ? "blocked" : "sealed";
      await client.query(`UPDATE capsules SET status = $2 WHERE capsule_id = $1`, [
        row.target_id,
        nextStatus,
      ]);
    }
  });
}
