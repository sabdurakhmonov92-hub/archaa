import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildGuessDoneEvent, buildWordVotedEvent } from "./events.js";
import type { GuessAnswerItem } from "./types.js";

export async function findExistingGuess(
  db: DbClients,
  quizId: string,
  guesserId: string,
): Promise<boolean> {
  const pool = db.router.getPoolForId(quizId);
  const res = await pool.query(
    `SELECT 1 FROM guesses WHERE quiz_id = $1 AND guesser_id = $2 LIMIT 1`,
    [quizId, guesserId],
  );
  return res.rows.length > 0;
}

export async function insertGuessAndOptionalWordTx(
  db: DbClients,
  params: {
    campaignId: number;
    quizId: string;
    ownerId: string;
    guesserId: string;
    guesserName: string;
    guesserUsername: string | null;
    answers: GuessAnswerItem[];
    score: number;
    maxScore: number;
    wordId?: number;
  },
): Promise<{ guessId: string }> {
  const pool = db.router.getPoolForId(params.ownerId);
  const guessId = db.router.nextIdCoLocated(params.ownerId);

  await withTransaction(pool, async (client) => {
    await client.query(
      `INSERT INTO guesses (guess_id, quiz_id, owner_id, guesser_id, guesser_name, guesser_username, answers, score, max_score)
       VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9)`,
      [
        guessId,
        params.quizId,
        params.ownerId,
        params.guesserId,
        params.guesserName,
        params.guesserUsername,
        JSON.stringify(params.answers),
        params.score,
        params.maxScore,
      ],
    );

    if (params.wordId) {
      const voteId = db.router.nextIdCoLocated(params.ownerId);
      await client.query(
        `INSERT INTO word_votes (vote_id, quiz_id, owner_id, voter_id, word_id)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (quiz_id, voter_id) DO UPDATE SET word_id = EXCLUDED.word_id`,
        [voteId, params.quizId, params.ownerId, params.guesserId, params.wordId],
      );

      const wordEv = buildWordVotedEvent({
        campaignId: params.campaignId,
        ownerId: params.ownerId,
        quizId: params.quizId,
        voterId: params.guesserId,
        wordId: params.wordId,
      });
      await writeOutboxEvent(client, wordEv.topic, wordEv.partitionKey, wordEv.envelope);
    }

    const guessEv = buildGuessDoneEvent({
      campaignId: params.campaignId,
      ownerId: params.ownerId,
      quizId: params.quizId,
      guesserId: params.guesserId,
      guesserName: params.guesserName,
      guesserUsername: params.guesserUsername,
      score: params.score,
      max: params.maxScore,
      wordId: params.wordId,
    });
    await writeOutboxEvent(client, guessEv.topic, guessEv.partitionKey, guessEv.envelope);
  });

  return { guessId };
}

export async function upsertWordVoteTx(
  db: DbClients,
  params: {
    campaignId: number;
    quizId: string;
    ownerId: string;
    voterId: string;
    wordId: number;
  },
): Promise<void> {
  const pool = db.router.getPoolForId(params.ownerId);
  const voteId = db.router.nextIdCoLocated(params.ownerId);
  await withTransaction(pool, async (client) => {
    await client.query(
      `INSERT INTO word_votes (vote_id, quiz_id, owner_id, voter_id, word_id)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (quiz_id, voter_id) DO UPDATE SET word_id = EXCLUDED.word_id`,
      [voteId, params.quizId, params.ownerId, params.voterId, params.wordId],
    );

    const ev = buildWordVotedEvent(params);
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });
}

export async function listTopGuessersForOwner(
  db: DbClients,
  ownerId: string,
  limit = 10,
): Promise<Array<{ guesserId: string; guesserName: string; score: number; maxScore: number }>> {
  const pool = db.router.getPoolForId(ownerId);
  const res = await pool.query<{
    guesser_id: string;
    guesser_name: string;
    score: number;
    max_score: number;
  }>(
    `SELECT guesser_id::text, guesser_name, score, max_score
     FROM guesses WHERE owner_id = $1 ORDER BY score DESC, created_at ASC LIMIT $2`,
    [ownerId, limit],
  );
  return res.rows.map((r) => ({
    guesserId: r.guesser_id,
    guesserName: r.guesser_name,
    score: r.score,
    maxScore: r.max_score,
  }));
}
