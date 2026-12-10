import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildCapsuleCreatedEvent, buildCapsuleOpenedEvent } from "./events.js";
import type { CapsuleRowData } from "./types.js";

interface RawCapsuleRow {
  capsule_id: string;
  recipient_id: string;
  campaign_id: number;
  ciphertext: string;
  wrapped_key: string;
  hint_type: CapsuleRowData["hintType"];
  hint_text: string | null;
  sender_display: string | null;
  deliver_at: Date;
  status: CapsuleRowData["status"];
  guess_attempts_left: number;
  guessed_correctly: boolean;
  reply_text: string | null;
  is_self_note: boolean;
  created_at: Date;
}

function mapCapsule(r: RawCapsuleRow): CapsuleRowData {
  return {
    capsuleId: r.capsule_id,
    recipientId: r.recipient_id,
    campaignId: r.campaign_id,
    ciphertext: r.ciphertext,
    wrappedKey: r.wrapped_key,
    hintType: r.hint_type,
    hintText: r.hint_text,
    senderDisplay: r.sender_display,
    deliverAt: r.deliver_at.toISOString(),
    status: r.status,
    guessAttemptsLeft: r.guess_attempts_left,
    guessedCorrectly: r.guessed_correctly,
    replyText: r.reply_text,
    isSelfNote: r.is_self_note,
    createdAt: r.created_at.toISOString(),
  };
}

export async function insertCapsuleTx(
  db: DbClients,
  params: {
    capsuleId: string;
    recipientId: string;
    senderId: string;
    campaignId: number;
    ciphertext: string;
    wrappedKey: string;
    hintType: CapsuleRowData["hintType"];
    hintText: string | null;
    senderDisplay: string | null;
    deliverAt: Date;
    status: CapsuleRowData["status"];
    moderationLabel: "pending" | "approved" | "blocked";
    isSelfNote: boolean;
  },
): Promise<void> {
  const pool = db.router.getPoolForId(params.recipientId);
  await withTransaction(pool, async (client) => {
    await client.query(
      `INSERT INTO capsules (
         capsule_id, recipient_id, campaign_id, ciphertext, wrapped_key,
         hint_type, hint_text, sender_display, deliver_at, status,
         guess_attempts_left, guessed_correctly, is_self_note
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 2, FALSE, $11)`,
      [
        params.capsuleId,
        params.recipientId,
        params.campaignId,
        params.ciphertext,
        params.wrappedKey,
        params.hintType,
        params.hintText,
        params.senderDisplay,
        params.deliverAt,
        params.status,
        params.isSelfNote,
      ],
    );

    const ev = buildCapsuleCreatedEvent({
      campaignId: params.campaignId,
      actorId: params.senderId,
      recipientId: params.recipientId,
      capsuleId: params.capsuleId,
      hintType: params.hintType,
      deliverAt: params.deliverAt.toISOString(),
      moderation: params.moderationLabel,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });
}

export async function listRecipientCapsules(
  db: DbClients,
  recipientId: string,
): Promise<CapsuleRowData[]> {
  const pool = db.router.getPoolForId(recipientId);
  const res = await pool.query<RawCapsuleRow>(
    `SELECT capsule_id::text, recipient_id::text, campaign_id, ciphertext, wrapped_key,
            hint_type, hint_text, sender_display, deliver_at, status,
            guess_attempts_left, guessed_correctly, reply_text, is_self_note, created_at
     FROM capsules
     WHERE recipient_id = $1 AND status <> 'blocked'
     ORDER BY created_at DESC
     LIMIT 100`,
    [recipientId],
  );
  return res.rows.map(mapCapsule);
}

export async function listRevokedCapsuleIds(
  db: DbClients,
  recipientId: string,
): Promise<string[]> {
  const pool = db.router.getPoolForId(recipientId);
  const res = await pool.query<{ capsule_id: string }>(
    `SELECT capsule_id::text FROM capsules WHERE recipient_id = $1 AND status = 'blocked'`,
    [recipientId],
  );
  return res.rows.map((r) => r.capsule_id);
}

export async function findCapsuleById(db: DbClients, capsuleId: string): Promise<CapsuleRowData | null> {
  const pool = db.router.getPoolForId(capsuleId);
  const res = await pool.query<RawCapsuleRow>(
    `SELECT capsule_id::text, recipient_id::text, campaign_id, ciphertext, wrapped_key,
            hint_type, hint_text, sender_display, deliver_at, status,
            guess_attempts_left, guessed_correctly, reply_text, is_self_note, created_at
     FROM capsules
     WHERE capsule_id = $1`,
    [capsuleId],
  );
  const row = res.rows[0];
  return row ? mapCapsule(row) : null;
}

export async function recordGuessWhoOutcome(
  db: DbClients,
  capsuleId: string,
  correct: boolean,
  revealedName: string | null,
): Promise<number> {
  const pool = db.router.getPoolForId(capsuleId);
  const res = await pool.query<{ guess_attempts_left: number }>(
    `UPDATE capsules
     SET guess_attempts_left = GREATEST(0, guess_attempts_left - 1),
         guessed_correctly = CASE WHEN $2 THEN TRUE ELSE guessed_correctly END,
         sender_display = CASE WHEN $2 THEN COALESCE($3, sender_display) ELSE sender_display END
     WHERE capsule_id = $1
     RETURNING guess_attempts_left`,
    [capsuleId, correct, revealedName],
  );
  return res.rows[0]?.guess_attempts_left ?? 0;
}

export async function saveCapsuleReplyTx(
  db: DbClients,
  params: {
    capsuleId: string;
    recipientId: string;
    campaignId: number;
    replyText: string;
  },
): Promise<void> {
  const pool = db.router.getPoolForId(params.capsuleId);
  await withTransaction(pool, async (client) => {
    await client.query(
      `UPDATE capsules
       SET reply_text = $2, status = 'unlocked'
       WHERE capsule_id = $1 AND recipient_id = $3`,
      [params.capsuleId, params.replyText, params.recipientId],
    );
    const ev = buildCapsuleOpenedEvent({
      campaignId: params.campaignId,
      recipientId: params.recipientId,
      capsuleId: params.capsuleId,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });
}

export async function countTotalCapsulesForRecipient(
  db: DbClients,
  recipientId: string,
): Promise<number> {
  const pool = db.router.getPoolForId(recipientId);
  const res = await pool.query<{ cnt: string }>(
    `SELECT COUNT(*)::text AS cnt FROM capsules WHERE recipient_id = $1 AND status <> 'blocked'`,
    [recipientId],
  );
  return Number(res.rows[0]?.cnt ?? 0);
}
