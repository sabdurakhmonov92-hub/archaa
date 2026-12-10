import {
  AppError,
  SubmitGuessRequestSchema,
  VoteWordRequestSchema,
  type SubmitGuessResponse,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import { recomputeCircleProgress } from "../circle/index.js";
import { lookupUserPublicSummary } from "../identity/index.js";
import { dispatchNotification } from "../notifications/index.js";
import { findQuizById } from "../quiz/index.js";
import { recordReferralVisit } from "../referral/index.js";
import {
  findExistingGuess,
  insertGuessAndOptionalWordTx,
  upsertWordVoteTx,
} from "./repo.js";

export async function submitQuizGuess(
  ctx: CoreContext,
  quizId: string,
  guesserId: string,
  input: unknown,
): Promise<SubmitGuessResponse> {
  const parsed = SubmitGuessRequestSchema.parse(input);
  const quiz = await findQuizById(ctx.db, quizId);
  if (!quiz) {
    throw new AppError("NOT_FOUND", "Quiz not found", 404);
  }
  if (quiz.ownerId === guesserId) {
    throw new AppError("BAD_REQUEST", "Cannot guess your own quiz", 400);
  }

  const duplicate = await findExistingGuess(ctx.db, quizId, guesserId);
  if (duplicate) {
    throw new AppError("ALREADY_ANSWERED", "You have already answered this quiz", 409);
  }

  const [guesser, owner, campaign] = await Promise.all([
    lookupUserPublicSummary(ctx, guesserId),
    lookupUserPublicSummary(ctx, quiz.ownerId),
    getCurrentCampaignState(ctx),
  ]);

  const answerMap = new Map<number, number>();
  for (const a of quiz.answers) {
    answerMap.set(a.questionId, a.selectedIndex);
  }

  const correctQuestionIds: number[] = [];
  for (const ans of parsed.answers) {
    if (answerMap.get(ans.questionId) === ans.selectedIndex) {
      correctQuestionIds.push(ans.questionId);
    }
  }

  const score = correctQuestionIds.length;
  const maxScore = Math.max(1, quiz.answers.length);

  const { guessId } = await insertGuessAndOptionalWordTx(ctx.db, {
    campaignId: campaign.campaignId,
    quizId,
    ownerId: quiz.ownerId,
    guesserId,
    guesserName: guesser?.name ?? "Do'st",
    guesserUsername: guesser?.username ?? null,
    answers: parsed.answers,
    score,
    maxScore,
    wordId: parsed.wordId,
  });

  await recordReferralVisit(ctx, quiz.ownerId, guesserId).catch(() => undefined);
  const circleFriendsCount = await recomputeCircleProgress(ctx, quiz.ownerId);

  if (owner) {
    await dispatchNotification(ctx, {
      userId: owner.userId,
      tgId: owner.tgId,
      priority: "P2",
      template: "quiz_guessed",
      lang: owner.lang,
      vars: {
        guesserName: guesser?.name ?? "Do'st",
        score,
        max: maxScore,
      },
    }).catch(() => undefined);
  }

  return {
    guessId,
    score,
    maxScore,
    correctQuestionIds,
    circleFriendsCount,
  };
}

export async function voteQuizWord(
  ctx: CoreContext,
  quizId: string,
  voterId: string,
  input: unknown,
): Promise<{ ok: true; wordId: number }> {
  const parsed = VoteWordRequestSchema.parse(input);
  const quiz = await findQuizById(ctx.db, quizId);
  if (!quiz) {
    throw new AppError("NOT_FOUND", "Quiz not found", 404);
  }
  if (quiz.ownerId === voterId) {
    throw new AppError("BAD_REQUEST", "Cannot vote for yourself", 400);
  }
  const campaign = await getCurrentCampaignState(ctx);
  await upsertWordVoteTx(ctx.db, {
    campaignId: campaign.campaignId,
    quizId,
    ownerId: quiz.ownerId,
    voterId,
    wordId: parsed.wordId,
  });
  return { ok: true, wordId: parsed.wordId };
}

export { listTopGuessersForOwner } from "./repo.js";
