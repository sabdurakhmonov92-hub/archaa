import type { DbClients } from "@sa/db";

export interface LeaderboardEntryRow {
  rank: number;
  id: string;
  name: string;
  subtitle: string | null;
  score: number;
}

export async function getNationalGoalScore(db: DbClients): Promise<number> {
  const res = await db.global.query<{ total: string }>(
    `SELECT COALESCE(SUM(score), 0)::text AS total FROM global_teams`,
  );
  return Number(res.rows[0]?.total ?? 0);
}

export async function getFriendsLeaderboardEntries(
  db: DbClients,
  userId: string,
): Promise<LeaderboardEntryRow[]> {
  const pool = db.router.getPoolForId(userId);
  const res = await pool.query<{
    guesser_id: string;
    guesser_name: string;
    guesser_username: string | null;
    score: number;
  }>(
    `SELECT guesser_id::text, guesser_name, guesser_username, score
     FROM guesses
     WHERE owner_id = $1
     ORDER BY score DESC, created_at ASC
     LIMIT 30`,
    [userId],
  );
  return res.rows.map((r, idx) => ({
    rank: idx + 1,
    id: r.guesser_id,
    name: r.guesser_name,
    subtitle: r.guesser_username ? `@${r.guesser_username}` : null,
    score: r.score,
  }));
}
