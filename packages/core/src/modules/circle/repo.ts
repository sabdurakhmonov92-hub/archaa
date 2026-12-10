import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import type { Language } from "@sa/contracts";
import { buildCircleChangedEvent } from "./events.js";
import type { CircleFriendRowData, CircleRowData } from "./types.js";

export async function getCircleRow(db: DbClients, ownerId: string): Promise<CircleRowData | null> {
  const pool = db.router.getPoolForId(ownerId);
  const res = await pool.query<{
    owner_id: string;
    campaign_id: number;
    stage: number;
    friends_count: number;
    direct_friends_count: number;
    network_friends_count: number;
    arch_type: string;
    updated_at: Date;
  }>(
    `SELECT owner_id::text, campaign_id, stage, friends_count, direct_friends_count, network_friends_count, arch_type, updated_at
     FROM circle_state WHERE owner_id = $1`,
    [ownerId],
  );
  const row = res.rows[0];
  if (!row) return null;
  return {
    ownerId: row.owner_id,
    campaignId: row.campaign_id,
    stage: row.stage,
    friendsCount: row.friends_count,
    directFriendsCount: row.direct_friends_count,
    networkFriendsCount: row.network_friends_count,
    archType: row.arch_type,
    updatedAt: row.updated_at.toISOString(),
  };
}

export async function getCircleFriends(
  db: DbClients,
  ownerId: string,
  lang: Language,
  limit = 15,
): Promise<CircleFriendRowData[]> {
  const pool = db.router.getPoolForId(ownerId);
  const guessRes = await pool.query<{
    guesser_id: string;
    guesser_name: string;
    guesser_username: string | null;
    score: number;
    created_at: Date;
  }>(
    `SELECT guesser_id::text, guesser_name, guesser_username, score, created_at
     FROM guesses
     WHERE owner_id = $1
     ORDER BY created_at ASC
     LIMIT $2`,
    [ownerId, limit],
  );

  const guesserIds = guessRes.rows.map((g) => g.guesser_id);
  const voteRes =
    guesserIds.length > 0
      ? await pool.query<{ voter_id: string; word_id: number }>(
          `SELECT voter_id::text, word_id FROM word_votes WHERE owner_id = $1 AND voter_id = ANY($2::bigint[])`,
          [ownerId, guesserIds],
        )
      : { rows: [] };

  const wordIds = Array.from(new Set(voteRes.rows.map((r) => r.word_id)));
  const wordLabelById = new Map<number, string>();
  if (wordIds.length > 0) {
    const wordsRes = await db.global.query<{ word_id: number; label_uz: string; label_ru: string }>(
      `SELECT word_id, label_uz, label_ru FROM words WHERE word_id = ANY($1::int[])`,
      [wordIds],
    );
    for (const w of wordsRes.rows) {
      wordLabelById.set(w.word_id, lang === "ru" ? w.label_ru : w.label_uz);
    }
  }

  const voteByVoter = new Map<string, string>();
  for (const v of voteRes.rows) {
    const label = wordLabelById.get(v.word_id);
    if (label) voteByVoter.set(v.voter_id, label);
  }

  return guessRes.rows.map((g) => ({
    guesserId: g.guesser_id,
    guesserName: g.guesser_name,
    guesserUsername: g.guesser_username,
    score: g.score,
    wordLabel: voteByVoter.get(g.guesser_id) ?? null,
    createdAt: g.created_at.toISOString(),
  }));
}

export async function recomputeAndSaveCircle(
  db: DbClients,
  params: {
    ownerId: string;
    campaignId: number;
    stage: number;
    friendsCount: number;
    directFriendsCount: number;
    networkFriendsCount: number;
  },
): Promise<void> {
  const pool = db.router.getPoolForId(params.ownerId);
  await withTransaction(pool, async (client) => {
    await client.query(
      `INSERT INTO circle_state (owner_id, campaign_id, stage, friends_count, direct_friends_count, network_friends_count, arch_type, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, 'classic', NOW())
       ON CONFLICT (owner_id) DO UPDATE SET
         stage = EXCLUDED.stage,
         friends_count = EXCLUDED.friends_count,
         direct_friends_count = EXCLUDED.direct_friends_count,
         network_friends_count = EXCLUDED.network_friends_count,
         updated_at = NOW()`,
      [
        params.ownerId,
        params.campaignId,
        params.stage,
        params.friendsCount,
        params.directFriendsCount,
        params.networkFriendsCount,
      ],
    );

    const ev = buildCircleChangedEvent(params);
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });
}

export async function countGuessersForOwner(db: DbClients, ownerId: string): Promise<number> {
  const pool = db.router.getPoolForId(ownerId);
  const res = await pool.query<{ cnt: string }>(
    `SELECT COUNT(*)::text AS cnt FROM guesses WHERE owner_id = $1`,
    [ownerId],
  );
  return Number(res.rows[0]?.cnt ?? 0);
}

export async function updateActiveTreeInDb(
  db: DbClients,
  userId: string,
  treeSlug: string,
): Promise<{ allowed: boolean; isFree: boolean }> {
  const treeRes = await db.global.query<{ slug: string; is_free: boolean }>(
    `SELECT slug, is_free FROM tree_types WHERE slug = $1`,
    [treeSlug],
  );
  const tree = treeRes.rows[0];
  if (!tree) {
    return { allowed: false, isFree: false };
  }

  const pool = db.router.getPoolForId(userId);
  if (!tree.is_free) {
    const entRes = await pool.query<{ sku: string }>(
      `SELECT sku FROM entitlements WHERE user_id = $1 AND sku IN ($2, 'premium_bundle')`,
      [userId, treeSlug],
    );
    if (entRes.rows.length === 0) {
      return { allowed: false, isFree: false };
    }
  }

  await withTransaction(pool, async (client) => {
    await client.query(`UPDATE users SET active_tree = $2, updated_at = NOW() WHERE user_id = $1`, [
      userId,
      treeSlug,
    ]);
    await client.query(`UPDATE circle_state SET arch_type = $2, updated_at = NOW() WHERE owner_id = $1`, [
      userId,
      treeSlug,
    ]);
  });

  return { allowed: true, isFree: tree.is_free };
}
