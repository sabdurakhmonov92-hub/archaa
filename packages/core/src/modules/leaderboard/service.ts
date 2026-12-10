import { getOrSetHotJson, RedisKeys } from "@sa/cache";
import {
  LeaderboardTypeSchema,
  type Language,
  type LeaderboardResponse,
  type LeaderboardType,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { findUserJoinedTeamIds, listGlobalTeams } from "../teams/index.js";
import { getFriendsLeaderboardEntries, getNationalGoalScore } from "./repo.js";

const NATIONAL_TARGET = 500_000;

export async function getLeaderboard(
  ctx: CoreContext,
  typeInput: string,
  userId: string | null,
  lang: Language = "uz",
  scopeId = "global",
): Promise<LeaderboardResponse> {
  const type: LeaderboardType = LeaderboardTypeSchema.catch("region").parse(typeInput);
  const cacheScope = type === "friends" ? (userId ?? "anon") : scopeId;
  const cacheKey = RedisKeys.leaderboard(type, cacheScope);

  return getOrSetHotJson<LeaderboardResponse>(
    ctx.redis.cache,
    cacheKey,
    30,
    async () => {
      const totalScore = await getNationalGoalScore(ctx.db);
      const globalGoal = {
        title:
          lang === "ru"
            ? "Общая ёлка Узбекистана"
            : "O'zbekiston archasi — Umumiy maqsad",
        currentScore: totalScore,
        targetScore: NATIONAL_TARGET,
        rewardText:
          lang === "ru"
            ? "При достижении цели откроется золотой салют для всех участников!"
            : "Maqsadga yetilganda barcha ishtirokchilar uchun Oltin Salyut ochiladi!",
      };

      if (type === "friends") {
        const entries = userId ? await getFriendsLeaderboardEntries(ctx.db, userId) : [];
        return {
          type,
          scopeId: cacheScope,
          globalGoal,
          entries,
          myRank: entries[0] ?? null,
          generatedAt: new Date().toISOString(),
        };
      }

      const teams = await listGlobalTeams(ctx.db, type);
      const entries = teams.slice(0, 50).map((t, idx) => ({
        rank: idx + 1,
        id: t.teamId,
        name: t.name,
        subtitle: t.region,
        score: t.score,
      }));

      let myRank = null;
      if (userId) {
        const joined = await findUserJoinedTeamIds(ctx.db, userId);
        const match = entries.find((e) => joined.includes(e.id));
        if (match) myRank = match;
      }

      return {
        type,
        scopeId: cacheScope,
        globalGoal,
        entries,
        myRank,
        generatedAt: new Date().toISOString(),
      };
    },
    2000,
  );
}
