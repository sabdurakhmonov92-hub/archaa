import type { ReferralStatsResponse } from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import {
  findInviterForUser,
  getReferralCountsForInviter,
  insertReferralRecord,
} from "./repo.js";

function computeNextMilestone(total: number): number {
  if (total < 7) return 7;
  if (total < 10) return 10;
  if (total < 15) return 15;
  return total + 5;
}

export async function recordReferralVisit(
  ctx: CoreContext,
  inviterId: string,
  inviteeId: string,
): Promise<{ counted: boolean; parentInviterId: string | null }> {
  if (inviterId === inviteeId) {
    return { counted: false, parentInviterId: null };
  }

  const inviterParent = await findInviterForUser(ctx.db, inviterId);
  const depth = Math.min(15, (inviterParent?.depth ?? 0) + 1);
  if (depth > 15) {
    return { counted: false, parentInviterId: null };
  }

  const campaign = await getCurrentCampaignState(ctx);
  const counted = await insertReferralRecord(ctx.db, {
    campaignId: campaign.campaignId,
    inviterId,
    parentInviterId: inviterParent?.inviterId ?? null,
    inviteeId,
    depth,
  });

  return { counted, parentInviterId: inviterParent?.inviterId ?? null };
}

export async function getReferralStats(
  ctx: CoreContext,
  userId: string,
): Promise<ReferralStatsResponse> {
  const counts = await getReferralCountsForInviter(ctx.db, userId);
  const total = counts.directCount + counts.networkCount;
  const inviteLink = `https://t.me/${ctx.env.BOT_USERNAME}?start=ref_${userId}`;

  return {
    inviteLink,
    directInvitedCount: counts.directCount,
    networkInvitedCount: counts.networkCount,
    totalFriendsCount: total,
    verifiedCount: counts.directCount,
    nextTreeMilestone: computeNextMilestone(total),
    kFactorWave: counts.networkCount > 0 ? 2 : 1,
  };
}

export { findInviterForUser, getReferralCountsForInviter } from "./repo.js";
