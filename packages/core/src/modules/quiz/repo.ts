import type { Pool } from "pg";
import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import type { Language } from "@sa/contracts";
import { buildQuizCompletedEvent, buildQuizCreatedEvent } from "./events.js";
import type { QuestionCatalogItem, QuizAnswerEntry, QuizRecord, WordCatalogItem } from "./types.js";

export async function fetchQuestionsCatalog(
  globalPool: Pool,
  lang: Language,
  ids?: number[],
): Promise<QuestionCatalogItem[]> {
  const res = ids && ids.length > 0
    ? await globalPool.query<{
        question_id: number;
        category: string;
        difficulty: "easy" | "medium" | "hard";
        text_uz: string;
        text_ru: string;
        options_uz: string[];
        options_ru: string[];
      }>(
        `SELECT question_id, category, difficulty, text_uz, text_ru, options_uz, options_ru
         FROM questions WHERE active = TRUE AND question_id = ANY($1::int[]) ORDER BY question_id ASC`,
        [ids],
      )
    : await globalPool.query<{
        question_id: number;
        category: string;
        difficulty: "easy" | "medium" | "hard";
        text_uz: string;
        text_ru: string;
        options_uz: string[];
        options_ru: string[];
      }>(
        `SELECT question_id, category, difficulty, text_uz, text_ru, options_uz, options_ru
         FROM questions WHERE active = TRUE ORDER BY question_id ASC`,
      );

  return res.rows.map((r) => ({
    id: r.question_id,
    category: r.category,
    difficulty: r.difficulty,
    text: lang === "ru" ? r.text_ru : r.text_uz,
    options: lang === "ru" ? r.options_ru : r.options_uz,
  }));
}

export async function fetchWordsCatalog(globalPool: Pool, lang: Language): Promise<WordCatalogItem[]> {
  const res = await globalPool.query<{
    word_id: number;
    label_uz: string;
    label_ru: string;
    tone: string;
  }>(`SELECT word_id, label_uz, label_ru, tone FROM words ORDER BY word_id ASC`);

  return res.rows.map((r) => ({
    id: r.word_id,
    label: lang === "ru" ? r.label_ru : r.label_uz,
    tone: r.tone,
  }));
}

export async function findQuizById(db: DbClients, quizId: string): Promise<QuizRecord | null> {
  const pool = db.router.getPoolForId(quizId);
  const res = await pool.query<{
    quiz_id: string;
    owner_id: string;
    campaign_id: number;
    question_ids: number[];
    answers: QuizAnswerEntry[];
    self_word: number;
    status: string;
    created_at: Date;
    updated_at: Date;
  }>(
    `SELECT quiz_id::text, owner_id::text, campaign_id, question_ids, answers, self_word, status, created_at, updated_at
     FROM quizzes WHERE quiz_id = $1`,
    [quizId],
  );
  const r = res.rows[0];
  if (!r) return null;
  const qIds = Array.isArray(r.question_ids) && r.question_ids.length > 0
    ? r.question_ids
    : r.answers.map((a) => a.questionId);
  return {
    quizId: r.quiz_id,
    ownerId: r.owner_id,
    campaignId: r.campaign_id,
    questionIds: qIds,
    answers: r.answers,
    selfWordId: r.self_word,
    status: r.status,
    createdAt: r.created_at.toISOString(),
    updatedAt: r.updated_at.toISOString(),
  };
}

export async function findActiveQuizByOwner(
  db: DbClients,
  ownerId: string,
  campaignId: number,
): Promise<QuizRecord | null> {
  const pool = db.router.getPoolForId(ownerId);
  const res = await pool.query<{
    quiz_id: string;
    owner_id: string;
    campaign_id: number;
    question_ids: number[];
    answers: QuizAnswerEntry[];
    self_word: number;
    status: string;
    created_at: Date;
    updated_at: Date;
  }>(
    `SELECT quiz_id::text, owner_id::text, campaign_id, question_ids, answers, self_word, status, created_at, updated_at
     FROM quizzes
     WHERE owner_id = $1 AND campaign_id = $2 AND status = 'active'
     ORDER BY created_at DESC LIMIT 1`,
    [ownerId, campaignId],
  );
  const r = res.rows[0];
  if (!r) return null;
  const qIds = Array.isArray(r.question_ids) && r.question_ids.length > 0
    ? r.question_ids
    : r.answers.map((a) => a.questionId);
  return {
    quizId: r.quiz_id,
    ownerId: r.owner_id,
    campaignId: r.campaign_id,
    questionIds: qIds,
    answers: r.answers,
    selfWordId: r.self_word,
    status: r.status,
    createdAt: r.created_at.toISOString(),
    updatedAt: r.updated_at.toISOString(),
  };
}

export async function saveQuiz(
  db: DbClients,
  params: {
    ownerId: string;
    campaignId: number;
    answers: QuizAnswerEntry[];
    selfWordId: number;
    lang: Language;
  },
): Promise<QuizRecord> {
  const pool = db.router.getPoolForId(params.ownerId);
  const quizId = db.router.nextIdCoLocated(params.ownerId);
  const questionIds = params.answers.map((a) => a.questionId);

  return withTransaction(pool, async (client) => {
    await client.query(
      `UPDATE quizzes SET status = 'archived', updated_at = NOW()
       WHERE owner_id = $1 AND campaign_id = $2 AND status = 'active'`,
      [params.ownerId, params.campaignId],
    );

    const res = await client.query<{
      quiz_id: string;
      owner_id: string;
      campaign_id: number;
      question_ids: number[];
      answers: QuizAnswerEntry[];
      self_word: number;
      status: string;
      created_at: Date;
      updated_at: Date;
    }>(
      `INSERT INTO quizzes (quiz_id, owner_id, campaign_id, question_ids, answers, self_word, status)
       VALUES ($1, $2, $3, $4::jsonb, $5::jsonb, $6, 'active')
       RETURNING quiz_id::text, owner_id::text, campaign_id, question_ids, answers, self_word, status, created_at, updated_at`,
      [
        quizId,
        params.ownerId,
        params.campaignId,
        JSON.stringify(questionIds),
        JSON.stringify(params.answers),
        params.selfWordId,
      ],
    );

    const createdEv = buildQuizCreatedEvent({
      campaignId: params.campaignId,
      ownerId: params.ownerId,
      quizId,
      lang: params.lang,
      answered: params.answers.length,
      selfWord: params.selfWordId,
    });
    await writeOutboxEvent(client, createdEv.topic, createdEv.partitionKey, createdEv.envelope);

    const completedEv = buildQuizCompletedEvent({
      campaignId: params.campaignId,
      ownerId: params.ownerId,
      quizId,
    });
    await writeOutboxEvent(client, completedEv.topic, completedEv.partitionKey, completedEv.envelope);

    const r = res.rows[0]!;
    return {
      quizId: r.quiz_id,
      ownerId: r.owner_id,
      campaignId: r.campaign_id,
      questionIds: r.question_ids,
      answers: r.answers,
      selfWordId: r.self_word,
      status: r.status,
      createdAt: r.created_at.toISOString(),
      updatedAt: r.updated_at.toISOString(),
    };
  });
}

export async function countGuessesForQuiz(db: DbClients, quizId: string): Promise<number> {
  const pool = db.router.getPoolForId(quizId);
  const res = await pool.query<{ cnt: string }>(
    `SELECT COUNT(*)::text AS cnt FROM guesses WHERE quiz_id = $1`,
    [quizId],
  );
  return Number(res.rows[0]?.cnt ?? 0);
}

export async function updateQuizQuestions(
  db: DbClients,
  quizId: string,
  questionIds: number[],
): Promise<void> {
  const pool = db.router.getPoolForId(quizId);
  await pool.query(
    `UPDATE quizzes SET question_ids = $2::jsonb, updated_at = NOW() WHERE quiz_id = $1`,
    [quizId, JSON.stringify(questionIds)],
  );
}
