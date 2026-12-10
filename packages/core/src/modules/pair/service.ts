import { isYearSummaryUnlocked } from "@sa/config";
import {
  AppError,
  PairCompareRequestSchema,
  type Language,
  type PairCompareResponse,
  type YearSummaryResponse,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "../campaigns/index.js";
import { getCircleState } from "../circle/index.js";
import { getEyesResult } from "../eyes/index.js";
import { listTopGuessersForOwner } from "../guess/index.js";
import { lookupUserPublicSummary } from "../identity/index.js";
import { countTotalCapsulesForRecipient } from "../letters/index.js";
import { findActiveQuizByOwner } from "../quiz/index.js";
import { findUserJoinedTeamIds, listGlobalTeams } from "../teams/index.js";
import { savePairResultTx } from "./repo.js";

export async function comparePair(
  ctx: CoreContext,
  userId: string,
  input: unknown,
  lang: Language = "uz",
): Promise<PairCompareResponse> {
  const flags = await getEffectiveSystemFlags(ctx);
  if (!flags.pair) {
    throw new AppError("DEGRADED_MODE", "Pair mode temporarily unavailable", 503);
  }

  const parsed = PairCompareRequestSchema.parse(input);
  if (parsed.partnerUserId === userId) {
    throw new AppError("BAD_REQUEST", "Cannot compare with yourself", 400);
  }

  const campaign = await getCurrentCampaignState(ctx);
  const [myQuiz, partnerQuiz, partner] = await Promise.all([
    findActiveQuizByOwner(ctx.db, userId, campaign.campaignId),
    findActiveQuizByOwner(ctx.db, parsed.partnerUserId, campaign.campaignId),
    lookupUserPublicSummary(ctx, parsed.partnerUserId),
  ]);

  if (!partner) {
    throw new AppError("NOT_FOUND", "Partner user not found", 404);
  }
  if (!myQuiz || !partnerQuiz) {
    throw new AppError(
      "BAD_REQUEST",
      "Both users must complete their 15-question quiz first",
      400,
    );
  }

  const partnerMap = new Map<number, number>(
    partnerQuiz.answers.map((a) => [a.questionId, a.selectedIndex]),
  );

  let matchedCount = 0;
  let totalCompared = 0;
  for (const a of myQuiz.answers) {
    const pVal = partnerMap.get(a.questionId);
    if (pVal !== undefined) {
      totalCompared += 1;
      if (pVal === a.selectedIndex) {
        matchedCount += 1;
      }
    }
  }

  const compatibilityPercent =
    totalCompared > 0 ? Math.round((matchedCount / totalCompared) * 100) : 50;

  const sharedTraits =
    lang === "ru"
      ? [
          compatibilityPercent >= 70 ? "На одной волне" : "Дополняют друг друга",
          myQuiz.selfWordId === partnerQuiz.selfWordId ? "Одинаковый характер" : "Общие интересы",
        ]
      : [
          compatibilityPercent >= 70 ? "Bir to'lqinda" : "Bir-birini to'ldiradi",
          myQuiz.selfWordId === partnerQuiz.selfWordId ? "O'xshash fe'l-atvor" : "Umumiy did",
        ];

  await savePairResultTx(ctx.db, {
    campaignId: campaign.campaignId,
    userA: userId,
    userB: parsed.partnerUserId,
    compatibilityPercent,
    matchedCount,
    totalCompared,
  });

  return {
    partnerUserId: partner.userId,
    partnerName: partner.name,
    partnerUsername: partner.username,
    compatibilityPercent,
    matchedCount,
    totalCompared,
    sharedTraits,
  };
}

export async function getYearSummary(
  ctx: CoreContext,
  userId: string,
  lang: Language = "uz",
): Promise<YearSummaryResponse> {
  const campaign = await getCurrentCampaignState(ctx);
  const unlocked =
    isYearSummaryUnlocked() ||
    campaign.phase === "midnight_unlock" ||
    campaign.phase === "post_holiday";

  if (!unlocked) {
    return {
      unlocked: false,
      unlocksAt: campaign.yearSummaryAt,
      summary: null,
    };
  }

  const [topGuessers, eyes, circle, lettersReceived, joinedTeamIds, allTeams] =
    await Promise.all([
      listTopGuessersForOwner(ctx.db, userId, 1),
      getEyesResult(ctx, userId, lang),
      getCircleState(ctx, userId, lang),
      countTotalCapsulesForRecipient(ctx.db, userId),
      findUserJoinedTeamIds(ctx.db, userId),
      listGlobalTeams(ctx.db),
    ]);

  const bestFriend = topGuessers[0] ?? null;
  let teamName: string | null = null;
  let teamRank: number | null = null;
  if (joinedTeamIds.length > 0) {
    const idx = allTeams.findIndex((t) => joinedTeamIds.includes(t.teamId));
    if (idx >= 0) {
      teamRank = idx + 1;
      teamName = allTeams[idx]?.name ?? null;
    }
  }

  return {
    unlocked: true,
    unlocksAt: campaign.yearSummaryAt,
    summary: {
      bestFriendName: bestFriend?.guesserName ?? null,
      bestFriendScore: bestFriend?.score ?? 0,
      topWords: eyes.distribution.slice(0, 3).map((d) => d.label),
      circleFriendsCount: circle.progression.friendsCount,
      lettersReceived,
      teamRank,
      teamName,
    },
  };
}
