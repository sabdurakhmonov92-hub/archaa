import type { EyesResultResponse, Language } from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import { fetchWordsCatalog, findActiveQuizByOwner } from "../quiz/index.js";
import { countUniqueRespondersForOwner, getWordVoteCountsForOwner } from "./repo.js";

const REQUIRED_FRIENDS = 3;

export async function getEyesResult(
  ctx: CoreContext,
  ownerId: string,
  lang: Language = "uz",
): Promise<EyesResultResponse> {
  const campaign = await getCurrentCampaignState(ctx);
  const [quiz, currentFriends, voteCounts, words] = await Promise.all([
    findActiveQuizByOwner(ctx.db, ownerId, campaign.campaignId),
    countUniqueRespondersForOwner(ctx.db, ownerId),
    getWordVoteCountsForOwner(ctx.db, ownerId),
    fetchWordsCatalog(ctx.db.global, lang),
  ]);

  const wordById = new Map(words.map((w) => [w.id, w.label]));
  const selfWord = quiz
    ? {
        id: quiz.selfWordId,
        label: wordById.get(quiz.selfWordId) ?? "Samimiy",
      }
    : null;

  const unlocked = currentFriends >= REQUIRED_FRIENDS;
  if (!unlocked) {
    return {
      unlocked: false,
      requiredFriends: REQUIRED_FRIENDS,
      currentFriends,
      selfWord,
      topFriendWord: null,
      distribution: [],
      totalVotes: voteCounts.reduce((acc, v) => acc + v.count, 0),
    };
  }

  const totalVotes = voteCounts.reduce((acc, v) => acc + v.count, 0);
  const distribution = voteCounts.map((v) => ({
    wordId: v.wordId,
    label: wordById.get(v.wordId) ?? `#${v.wordId}`,
    count: v.count,
    percentage: totalVotes > 0 ? Math.round((v.count / totalVotes) * 100) : 0,
  }));

  const top = distribution[0];
  return {
    unlocked: true,
    requiredFriends: REQUIRED_FRIENDS,
    currentFriends,
    selfWord,
    topFriendWord: top ? { id: top.wordId, label: top.label } : null,
    distribution,
    totalVotes,
  };
}
