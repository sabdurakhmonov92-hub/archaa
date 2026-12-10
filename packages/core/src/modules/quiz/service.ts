import { getOrSetHotJson, invalidateLocalHotKey, RedisKeys } from "@sa/cache";
import {
  AppError,
  CreateQuizRequestSchema,
  SwapQuestionsRequestSchema,
  type CreateQuizResponse,
  type Language,
  type PublicQuizResponse,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import {
  invalidateBootstrapCache,
  lookupUserPublicSummary,
  saveLinkToken,
} from "../identity/index.js";
import {
  countGuessesForQuiz,
  fetchQuestionsCatalog,
  fetchWordsCatalog,
  findActiveQuizByOwner,
  findQuizById,
  saveQuiz,
  updateQuizQuestions,
} from "./repo.js";
import type { QuizCatalogPayload } from "./types.js";

export async function getQuizCatalog(
  ctx: CoreContext,
  lang: Language = "uz",
): Promise<QuizCatalogPayload> {
  const [questions, words] = await Promise.all([
    fetchQuestionsCatalog(ctx.db.global, lang),
    fetchWordsCatalog(ctx.db.global, lang),
  ]);
  return { lang, questions, words };
}

export async function createOrReplaceQuiz(
  ctx: CoreContext,
  ownerId: string,
  input: unknown,
): Promise<CreateQuizResponse> {
  const parsed = CreateQuizRequestSchema.parse(input);
  const campaign = await getCurrentCampaignState(ctx);
  const quiz = await saveQuiz(ctx.db, {
    ownerId,
    campaignId: campaign.campaignId,
    answers: parsed.answers,
    selfWordId: parsed.selfWordId,
    lang: parsed.lang,
  });

  await saveLinkToken(ctx.db.global, {
    token: `quiz_${quiz.quizId}`,
    kind: "quiz",
    targetId: quiz.quizId,
    ownerId,
  });

  await invalidateBootstrapCache(ctx, ownerId);
  const pubKey = RedisKeys.quizPublic(quiz.quizId);
  await ctx.redis.cache.del(pubKey);
  invalidateLocalHotKey(pubKey);

  return {
    quizId: quiz.quizId,
    publicLink: `https://t.me/${ctx.env.BOT_USERNAME}?start=quiz_${quiz.quizId}`,
    answeredCount: quiz.answers.length,
    selfWordId: quiz.selfWordId,
  };
}

export async function swapQuizQuestions(
  ctx: CoreContext,
  ownerId: string,
  quizId: string,
  input: unknown,
) {
  const parsed = SwapQuestionsRequestSchema.parse(input);
  const quiz = await findQuizById(ctx.db, quizId);
  if (!quiz) {
    throw new AppError("NOT_FOUND", "Quiz not found", 404);
  }
  if (quiz.ownerId !== ownerId) {
    throw new AppError("FORBIDDEN", "Only quiz owner can swap questions", 403);
  }

  const guessCount = await countGuessesForQuiz(ctx.db, quizId);
  if (guessCount > 0) {
    throw new AppError(
      "CONFLICT",
      "Cannot swap questions after friends have already answered",
      409,
    );
  }

  await updateQuizQuestions(ctx.db, quizId, parsed.questionIds);
  const pubKey = RedisKeys.quizPublic(quizId);
  await ctx.redis.cache.del(pubKey);
  invalidateLocalHotKey(pubKey);
  return { quizId, questionIds: parsed.questionIds };
}

export async function getPublicQuiz(
  ctx: CoreContext,
  quizId: string,
  viewerId: string | null,
  lang: Language = "uz",
): Promise<PublicQuizResponse> {
  const cacheKey = `${RedisKeys.quizPublic(quizId)}:${lang}`;
  const base = await getOrSetHotJson<Omit<PublicQuizResponse, "alreadyGuessed">>(
    ctx.redis.cache,
    cacheKey,
    60,
    async () => {
      const quiz = await findQuizById(ctx.db, quizId);
      if (!quiz) {
        throw new AppError("NOT_FOUND", "Quiz not found", 404);
      }
      const [owner, questions, words] = await Promise.all([
        lookupUserPublicSummary(ctx, quiz.ownerId),
        fetchQuestionsCatalog(ctx.db.global, lang, quiz.questionIds),
        fetchWordsCatalog(ctx.db.global, lang),
      ]);

      return {
        quizId: quiz.quizId,
        ownerId: quiz.ownerId,
        ownerName: owner?.name ?? "Do'st",
        ownerUsername: owner?.username ?? null,
        archType: "classic",
        questions,
        wordOptions: words.map((w) => ({ id: w.id, label: w.label })),
      };
    },
    2000,
  );

  let alreadyGuessed = false;
  if (viewerId) {
    const pool = ctx.db.router.getPoolForId(quizId);
    const res = await pool.query(
      `SELECT 1 FROM guesses WHERE quiz_id = $1 AND guesser_id = $2 LIMIT 1`,
      [quizId, viewerId],
    );
    alreadyGuessed = res.rows.length > 0;
  }

  return { ...base, alreadyGuessed };
}

export async function getOwnerActiveQuiz(ctx: CoreContext, ownerId: string) {
  const campaign = await getCurrentCampaignState(ctx);
  const quiz = await findActiveQuizByOwner(ctx.db, ownerId, campaign.campaignId);
  if (!quiz) return null;
  const guessCount = await countGuessesForQuiz(ctx.db, quiz.quizId);
  return { ...quiz, guessCount };
}

export { findQuizById, findActiveQuizByOwner, fetchWordsCatalog } from "./repo.js";
