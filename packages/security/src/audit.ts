import type { Pool } from "pg";

export interface AuditEntryInput {
  actorId: string;
  action: string;
  targetType: string;
  targetId: string;
  reason?: string;
  metadata?: Record<string, unknown>;
}

export async function writeAuditLog(pool: Pool, entry: AuditEntryInput): Promise<void> {
  await pool.query(
    `INSERT INTO audit_log (actor_id, action, target_type, target_id, reason, metadata, created_at)
     VALUES ($1, $2, $3, $4, $5, $6::jsonb, NOW())`,
    [
      entry.actorId,
      entry.action,
      entry.targetType,
      entry.targetId,
      entry.reason ?? null,
      JSON.stringify(entry.metadata ?? {}),
    ],
  );
}
