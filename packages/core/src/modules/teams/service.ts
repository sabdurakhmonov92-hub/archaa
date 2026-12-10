import { AppError, type TeamItem, type TeamKind } from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "../campaigns/index.js";
import {
  addScoreToUserTeams,
  findUserJoinedTeamIds,
  joinTeamTx,
  listGlobalTeams,
} from "./repo.js";

export async function listTeamsForUser(
  ctx: CoreContext,
  userId: string | null,
  kind?: TeamKind,
): Promise<TeamItem[]> {
  const [teams, joinedIds] = await Promise.all([
    listGlobalTeams(ctx.db, kind),
    userId ? findUserJoinedTeamIds(ctx.db, userId) : Promise.resolve([]),
  ]);
  const joinedSet = new Set(joinedIds);
  return teams.map((t) => ({
    teamId: t.teamId,
    kind: t.kind,
    name: t.name,
    region: t.region,
    score: t.score,
    joined: joinedSet.has(t.teamId),
  }));
}

export async function joinTeam(ctx: CoreContext, userId: string, teamId: string) {
  const flags = await getEffectiveSystemFlags(ctx);
  if (!flags.teams) {
    throw new AppError("DEGRADED_MODE", "Teams are disabled in degraded mode", 503);
  }
  const campaign = await getCurrentCampaignState(ctx);
  try {
    const res = await joinTeamTx(ctx.db, userId, teamId, campaign.campaignId);
    return { teamId, joined: res.joined, score: res.score };
  } catch {
    throw new AppError("NOT_FOUND", "Team not found", 404);
  }
}

export { listGlobalTeams, findUserJoinedTeamIds, addScoreToUserTeams };
