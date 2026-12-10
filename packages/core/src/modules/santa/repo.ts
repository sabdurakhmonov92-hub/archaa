import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildSantaDrawnEvent } from "./events.js";
import type { SantaAssignment, SantaGroupRow, SantaMemberRow } from "./types.js";

export async function createSantaGroupTx(
  db: DbClients,
  params: {
    organizerId: string;
    organizerName: string;
    organizerUsername: string | null;
    title: string;
    inviteCode: string;
    budgetHint: string | null;
    revealAt: Date;
  },
): Promise<SantaGroupRow> {
  const pool = db.router.getPoolForId(params.organizerId);
  const groupId = db.router.nextIdCoLocated(params.organizerId);

  const row = await withTransaction(pool, async (client) => {
    const res = await client.query<{
      group_id: string;
      organizer_id: string;
      title: string;
      invite_code: string;
      budget_hint: string | null;
      status: SantaGroupRow["status"];
      reveal_at: Date;
      created_at: Date;
    }>(
      `INSERT INTO santa_groups (group_id, organizer_id, title, invite_code, budget_hint, status, reveal_at)
       VALUES ($1, $2, $3, $4, $5, 'open', $6)
       RETURNING group_id::text, organizer_id::text, title, invite_code, budget_hint, status, reveal_at, created_at`,
      [
        groupId,
        params.organizerId,
        params.title,
        params.inviteCode,
        params.budgetHint,
        params.revealAt,
      ],
    );

    await client.query(
      `INSERT INTO santa_members (group_id, user_id, name, username, exclusions)
       VALUES ($1, $2, $3, $4, '[]'::jsonb)
       ON CONFLICT (group_id, user_id) DO NOTHING`,
      [groupId, params.organizerId, params.organizerName, params.organizerUsername],
    );

    const r = res.rows[0]!;
    return {
      groupId: r.group_id,
      organizerId: r.organizer_id,
      title: r.title,
      inviteCode: r.invite_code,
      budgetHint: r.budget_hint,
      status: r.status,
      revealAt: r.reveal_at.toISOString(),
      createdAt: r.created_at.toISOString(),
    };
  });

  await db.global.query(
    `INSERT INTO santa_directory (invite_code, group_id, organizer_id)
     VALUES ($1, $2, $3)
     ON CONFLICT (invite_code) DO NOTHING`,
    [params.inviteCode, groupId, params.organizerId],
  );

  return row;
}

export async function resolveSantaGroupIdByCode(
  db: DbClients,
  inviteCode: string,
): Promise<string | null> {
  const res = await db.global.query<{ group_id: string }>(
    `SELECT group_id::text FROM santa_directory WHERE invite_code = $1`,
    [inviteCode.toUpperCase()],
  );
  return res.rows[0]?.group_id ?? null;
}

export async function findSantaGroupById(
  db: DbClients,
  groupId: string,
): Promise<SantaGroupRow | null> {
  const pool = db.router.getPoolForId(groupId);
  const res = await pool.query<{
    group_id: string;
    organizer_id: string;
    title: string;
    invite_code: string;
    budget_hint: string | null;
    status: SantaGroupRow["status"];
    reveal_at: Date;
    created_at: Date;
  }>(
    `SELECT group_id::text, organizer_id::text, title, invite_code, budget_hint, status, reveal_at, created_at
     FROM santa_groups WHERE group_id = $1`,
    [groupId],
  );
  const r = res.rows[0];
  if (!r) return null;
  return {
    groupId: r.group_id,
    organizerId: r.organizer_id,
    title: r.title,
    inviteCode: r.invite_code,
    budgetHint: r.budget_hint,
    status: r.status,
    revealAt: r.reveal_at.toISOString(),
    createdAt: r.created_at.toISOString(),
  };
}

export async function addSantaMember(
  db: DbClients,
  params: {
    groupId: string;
    userId: string;
    name: string;
    username: string | null;
  },
): Promise<void> {
  const pool = db.router.getPoolForId(params.groupId);
  await pool.query(
    `INSERT INTO santa_members (group_id, user_id, name, username, exclusions)
     VALUES ($1, $2, $3, $4, '[]'::jsonb)
     ON CONFLICT (group_id, user_id) DO NOTHING`,
    [params.groupId, params.userId, params.name, params.username],
  );
}

export async function listSantaMembers(
  db: DbClients,
  groupId: string,
): Promise<SantaMemberRow[]> {
  const pool = db.router.getPoolForId(groupId);
  const res = await pool.query<{
    group_id: string;
    user_id: string;
    name: string;
    username: string | null;
    exclusions: string[];
    joined_at: Date;
  }>(
    `SELECT group_id::text, user_id::text, name, username, exclusions, joined_at
     FROM santa_members WHERE group_id = $1 ORDER BY joined_at ASC`,
    [groupId],
  );
  return res.rows.map((r) => ({
    groupId: r.group_id,
    userId: r.user_id,
    name: r.name,
    username: r.username,
    exclusions: Array.isArray(r.exclusions) ? r.exclusions : [],
    joinedAt: r.joined_at.toISOString(),
  }));
}

export async function saveSantaDrawsTx(
  db: DbClients,
  params: {
    campaignId: number;
    groupId: string;
    actorId: string;
    assignments: SantaAssignment[];
  },
): Promise<void> {
  const pool = db.router.getPoolForId(params.groupId);
  await withTransaction(pool, async (client) => {
    const lockRes = await client.query<{ status: string }>(
      `SELECT status FROM santa_groups WHERE group_id = $1 FOR UPDATE`,
      [params.groupId],
    );
    const currentStatus = lockRes.rows[0]?.status;
    if (currentStatus !== "open") {
      throw new Error("Group already drawn");
    }

    for (const a of params.assignments) {
      await client.query(
        `INSERT INTO santa_draws (group_id, giver_id, recipient_id, giver_name, recipient_name)
         VALUES ($1, $2, $3, $4, $5)`,
        [params.groupId, a.giverId, a.recipientId, a.giverName, a.recipientName],
      );
    }

    await client.query(`UPDATE santa_groups SET status = 'drawn' WHERE group_id = $1`, [
      params.groupId,
    ]);

    const ev = buildSantaDrawnEvent({
      campaignId: params.campaignId,
      actorId: params.actorId,
      groupId: params.groupId,
      participantCount: params.assignments.length,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });
}

export async function getMySantaAssignment(
  db: DbClients,
  groupId: string,
  userId: string,
): Promise<{ userId: string; name: string } | null> {
  const pool = db.router.getPoolForId(groupId);
  const res = await pool.query<{ recipient_id: string; recipient_name: string }>(
    `SELECT recipient_id::text, recipient_name FROM santa_draws WHERE group_id = $1 AND giver_id = $2`,
    [groupId, userId],
  );
  const row = res.rows[0];
  return row ? { userId: row.recipient_id, name: row.recipient_name } : null;
}

export async function getMySantaGiver(
  db: DbClients,
  groupId: string,
  userId: string,
): Promise<{ userId: string; name: string } | null> {
  const pool = db.router.getPoolForId(groupId);
  const res = await pool.query<{ giver_id: string; giver_name: string }>(
    `SELECT giver_id::text, giver_name FROM santa_draws WHERE group_id = $1 AND recipient_id = $2`,
    [groupId, userId],
  );
  const row = res.rows[0];
  return row ? { userId: row.giver_id, name: row.giver_name } : null;
}

export async function insertSantaQa(
  db: DbClients,
  params: {
    groupId: string;
    senderId: string;
    targetRole: "giver" | "recipient";
    text: string;
  },
): Promise<string> {
  const pool = db.router.getPoolForId(params.groupId);
  const qaId = db.router.nextIdCoLocated(params.groupId);
  await pool.query(
    `INSERT INTO santa_qa (qa_id, group_id, sender_id, target_role, text)
     VALUES ($1, $2, $3, $4, $5)`,
    [qaId, params.groupId, params.senderId, params.targetRole, params.text],
  );
  return qaId;
}

export async function listSantaQa(
  db: DbClients,
  groupId: string,
): Promise<
  Array<{
    qaId: string;
    groupId: string;
    senderId: string;
    targetRole: "giver" | "recipient";
    text: string;
    createdAt: string;
  }>
> {
  const pool = db.router.getPoolForId(groupId);
  const res = await pool.query<{
    qa_id: string;
    group_id: string;
    sender_id: string;
    target_role: "giver" | "recipient";
    text: string;
    created_at: Date;
  }>(
    `SELECT qa_id::text, group_id::text, sender_id::text, target_role, text, created_at
     FROM santa_qa WHERE group_id = $1 ORDER BY created_at DESC LIMIT 50`,
    [groupId],
  );
  return res.rows.map((r) => ({
    qaId: r.qa_id,
    groupId: r.group_id,
    senderId: r.sender_id,
    targetRole: r.target_role,
    text: r.text,
    createdAt: r.created_at.toISOString(),
  }));
}
