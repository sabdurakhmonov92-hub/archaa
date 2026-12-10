import type { Pool } from "pg";
import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import type { Language } from "@sa/contracts";
import { buildUserSeenEvent } from "./events.js";
import type { LinkTokenRecord, UpsertTelegramUserInput, UserRecord } from "./types.js";

interface UserRow {
  user_id: string;
  tg_id: string;
  name: string;
  username: string | null;
  lang: Language;
  region: string | null;
  active_tree: string;
  is_premium: boolean;
  created_at: Date;
  updated_at: Date;
}

function mapUserRow(row: UserRow): UserRecord {
  return {
    userId: String(row.user_id),
    tgId: Number(row.tg_id),
    name: row.name,
    username: row.username,
    lang: row.lang,
    region: row.region,
    activeTree: row.active_tree,
    isPremium: row.is_premium,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}

export async function findUserIdByTgId(globalPool: Pool, tgId: number): Promise<string | null> {
  const res = await globalPool.query<{ user_id: string }>(
    `SELECT user_id::text FROM user_directory WHERE tg_id = $1`,
    [tgId],
  );
  return res.rows[0]?.user_id ?? null;
}

export async function findUserSummaryById(
  globalPool: Pool,
  userId: string,
): Promise<{ userId: string; tgId: number; name: string; username: string | null; lang: Language } | null> {
  const res = await globalPool.query<{
    user_id: string;
    tg_id: string;
    name: string;
    username: string | null;
    lang: Language;
  }>(
    `SELECT user_id::text, tg_id::text, name, username, lang FROM user_directory WHERE user_id = $1`,
    [userId],
  );
  const row = res.rows[0];
  if (!row) return null;
  return {
    userId: row.user_id,
    tgId: Number(row.tg_id),
    name: row.name,
    username: row.username,
    lang: row.lang,
  };
}

export async function findUserById(db: DbClients, userId: string): Promise<UserRecord | null> {
  const pool = db.router.getPoolForId(userId);
  const res = await pool.query<UserRow>(
    `SELECT user_id::text, tg_id::text, name, username, lang, region, active_tree, is_premium, created_at, updated_at
     FROM users
     WHERE user_id = $1`,
    [userId],
  );
  const row = res.rows[0];
  return row ? mapUserRow(row) : null;
}

export async function upsertUserFromTelegram(
  db: DbClients,
  campaignId: number,
  input: UpsertTelegramUserInput,
): Promise<{ user: UserRecord; isNewUser: boolean }> {
  const existingUid = await findUserIdByTgId(db.global, input.tgId);
  const userId = existingUid ?? db.router.nextIdForTgUser(input.tgId);
  const isNewUser = existingUid === null;
  const shardPool = db.router.getPoolForId(userId);

  const user = await withTransaction(shardPool, async (client) => {
    const res = await client.query<UserRow>(
      `INSERT INTO users (user_id, tg_id, name, username, lang, is_premium)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (tg_id) DO UPDATE SET
         name = EXCLUDED.name,
         username = EXCLUDED.username,
         is_premium = EXCLUDED.is_premium,
         updated_at = NOW()
       RETURNING user_id::text, tg_id::text, name, username, lang, region, active_tree, is_premium, created_at, updated_at`,
      [userId, input.tgId, input.name, input.username, input.lang, input.isPremium],
    );

    await client.query(
      `INSERT INTO circle_state (owner_id, campaign_id, stage, friends_count, direct_friends_count, network_friends_count, arch_type)
       VALUES ($1, $2, 0, 0, 0, 0, 'classic')
       ON CONFLICT (owner_id) DO NOTHING`,
      [userId, campaignId],
    );

    const ev = buildUserSeenEvent({
      campaignId,
      userId,
      tgId: input.tgId,
      isNewUser,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);

    const row = res.rows[0];
    if (!row) {
      throw new Error("Failed to upsert user");
    }
    return mapUserRow(row);
  });

  await db.global.query(
    `INSERT INTO user_directory (tg_id, user_id, name, username, lang, updated_at)
     VALUES ($1, $2, $3, $4, $5, NOW())
     ON CONFLICT (tg_id) DO UPDATE SET
       name = EXCLUDED.name,
       username = EXCLUDED.username,
       updated_at = NOW()`,
    [input.tgId, user.userId, input.name, input.username, user.lang],
  );

  return { user, isNewUser };
}

export async function updateUserProfileRow(
  db: DbClients,
  userId: string,
  patch: { name?: string; lang?: Language; region?: string | null },
): Promise<UserRecord | null> {
  const pool = db.router.getPoolForId(userId);
  const res = await pool.query<UserRow>(
    `UPDATE users
     SET name = COALESCE($2, name),
         lang = COALESCE($3, lang),
         region = CASE WHEN $4::boolean THEN $5 ELSE region END,
         updated_at = NOW()
     WHERE user_id = $1
     RETURNING user_id::text, tg_id::text, name, username, lang, region, active_tree, is_premium, created_at, updated_at`,
    [
      userId,
      patch.name ?? null,
      patch.lang ?? null,
      patch.region !== undefined,
      patch.region ?? null,
    ],
  );
  const row = res.rows[0];
  if (!row) return null;

  await db.global.query(
    `UPDATE user_directory
     SET name = $2, lang = $3, region = $4, updated_at = NOW()
     WHERE user_id = $1`,
    [userId, row.name, row.lang, row.region],
  );

  return mapUserRow(row);
}

export async function getUserBootstrapMetrics(
  db: DbClients,
  userId: string,
): Promise<{
  circle: {
    stage: number;
    arch: string;
    friendsCount: number;
    directFriendsCount: number;
    networkFriendsCount: number;
  };
  unreadLettersCount: number;
  hasQuiz: boolean;
}> {
  const pool = db.router.getPoolForId(userId);
  const [circleRes, lettersRes, quizRes] = await Promise.all([
    pool.query<{
      stage: number;
      arch_type: string;
      friends_count: number;
      direct_friends_count: number;
      network_friends_count: number;
    }>(
      `SELECT stage, arch_type, friends_count, direct_friends_count, network_friends_count
       FROM circle_state WHERE owner_id = $1`,
      [userId],
    ),
    pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt
       FROM capsules
       WHERE recipient_id = $1 AND status IN ('sealed', 'unlocked', 'moderation')`,
      [userId],
    ),
    pool.query<{ exists: boolean }>(
      `SELECT EXISTS(SELECT 1 FROM quizzes WHERE owner_id = $1 AND status = 'active') AS exists`,
      [userId],
    ),
  ]);

  const c = circleRes.rows[0];
  return {
    circle: {
      stage: c?.stage ?? 0,
      arch: c?.arch_type ?? "classic",
      friendsCount: c?.friends_count ?? 0,
      directFriendsCount: c?.direct_friends_count ?? 0,
      networkFriendsCount: c?.network_friends_count ?? 0,
    },
    unreadLettersCount: Number(lettersRes.rows[0]?.cnt ?? 0),
    hasQuiz: quizRes.rows[0]?.exists ?? false,
  };
}

export async function saveLinkToken(globalPool: Pool, record: LinkTokenRecord): Promise<void> {
  await globalPool.query(
    `INSERT INTO link_tokens (token, kind, target_id, owner_id)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (token) DO NOTHING`,
    [record.token, record.kind, record.targetId, record.ownerId],
  );
}

export async function findLinkToken(globalPool: Pool, token: string): Promise<LinkTokenRecord | null> {
  const res = await globalPool.query<{
    token: string;
    kind: LinkTokenRecord["kind"];
    target_id: string;
    owner_id: string;
  }>(
    `SELECT token, kind, target_id, owner_id::text FROM link_tokens WHERE token = $1`,
    [token],
  );
  const row = res.rows[0];
  if (!row) return null;
  return {
    token: row.token,
    kind: row.kind,
    targetId: row.target_id,
    ownerId: row.owner_id,
  };
}

export async function exportAllUserShardData(db: DbClients, userId: string): Promise<Record<string, unknown>> {
  const pool = db.router.getPoolForId(userId);
  const [user, quizzes, guesses, capsules, purchases, entitlements, referrals] = await Promise.all([
    pool.query(`SELECT * FROM users WHERE user_id = $1`, [userId]),
    pool.query(`SELECT * FROM quizzes WHERE owner_id = $1`, [userId]),
    pool.query(`SELECT * FROM guesses WHERE owner_id = $1`, [userId]),
    pool.query(
      `SELECT capsule_id::text, hint_type, hint_text, deliver_at, status, reply_text, created_at
       FROM capsules WHERE recipient_id = $1`,
      [userId],
    ),
    pool.query(`SELECT * FROM purchases WHERE user_id = $1`, [userId]),
    pool.query(`SELECT * FROM entitlements WHERE user_id = $1`, [userId]),
    pool.query(`SELECT * FROM referrals WHERE inviter_id = $1 OR invitee_id = $1`, [userId]),
  ]);

  return {
    exportedAt: new Date().toISOString(),
    profile: user.rows[0] ?? null,
    quizzes: quizzes.rows,
    guessesReceived: guesses.rows,
    capsulesReceived: capsules.rows,
    purchases: purchases.rows,
    entitlements: entitlements.rows,
    referrals: referrals.rows,
  };
}

export async function deleteUserShardData(db: DbClients, userId: string): Promise<void> {
  const pool = db.router.getPoolForId(userId);
  await withTransaction(pool, async (client) => {
    await client.query(`DELETE FROM guesses WHERE owner_id = $1`, [userId]);
    await client.query(`DELETE FROM word_votes WHERE owner_id = $1`, [userId]);
    await client.query(`DELETE FROM quizzes WHERE owner_id = $1`, [userId]);
    await client.query(`DELETE FROM circle_state WHERE owner_id = $1`, [userId]);
    await client.query(`DELETE FROM capsule_hints WHERE recipient_id = $1`, [userId]);
    await client.query(`DELETE FROM capsules WHERE recipient_id = $1`, [userId]);
    await client.query(`DELETE FROM notification_log WHERE user_id = $1`, [userId]);
    await client.query(`DELETE FROM greeting_history WHERE sender_id = $1`, [userId]);
    await client.query(`DELETE FROM blocks WHERE blocker_id = $1 OR blocked_id = $1`, [userId]);
    await client.query(`DELETE FROM users WHERE user_id = $1`, [userId]);
  });
  await db.global.query(`DELETE FROM user_directory WHERE user_id = $1`, [userId]);
}
