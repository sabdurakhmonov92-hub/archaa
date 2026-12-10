import type { DbClients } from "@sa/db";

export async function countUniqueRespondersForOwner(
  db: DbClients,
  ownerId: string,
): Promise<number> {
  const pool = db.router.getPoolForId(ownerId);
  const res = await pool.query<{ cnt: string }>(
    `SELECT COUNT(DISTINCT uid)::text AS cnt
     FROM (
       SELECT guesser_id AS uid FROM guesses WHERE owner_id = $1
       UNION
       SELECT voter_id AS uid FROM word_votes WHERE owner_id = $1
     ) sub`,
    [ownerId],
  );
  return Number(res.rows[0]?.cnt ?? 0);
}

export async function getWordVoteCountsForOwner(
  db: DbClients,
  ownerId: string,
): Promise<Array<{ wordId: number; count: number }>> {
  const pool = db.router.getPoolForId(ownerId);
  const res = await pool.query<{ word_id: number; cnt: string }>(
    `SELECT word_id, COUNT(*)::text AS cnt
     FROM word_votes
     WHERE owner_id = $1
     GROUP BY word_id
     ORDER BY COUNT(*) DESC, word_id ASC`,
    [ownerId],
  );
  return res.rows.map((r) => ({ wordId: r.word_id, count: Number(r.cnt) }));
}
