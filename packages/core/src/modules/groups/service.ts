import {
  AppError,
  GroupSettingsRequestSchema,
  type GroupTreeResponse,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "../campaigns/index.js";
import { findChatGroup, incrementChatGroupScore, upsertChatGroupTx } from "./repo.js";

function computeGroupStage(score: number): number {
  if (score >= 500) return 4;
  if (score >= 250) return 3;
  if (score >= 100) return 2;
  if (score >= 25) return 1;
  return 0;
}

export async function updateGroupSettings(
  ctx: CoreContext,
  actorId: string,
  chatId: string,
  input: unknown,
  chatType: "group" | "supergroup" | "channel" = "group",
): Promise<GroupTreeResponse> {
  const flags = await getEffectiveSystemFlags(ctx);
  if (!flags.groups) {
    throw new AppError("DEGRADED_MODE", "Group trees paused in degraded mode", 503);
  }
  const parsed = GroupSettingsRequestSchema.parse(input);
  const campaign = await getCurrentCampaignState(ctx);
  const existing = await findChatGroup(ctx.db, chatId);

  const saved = await upsertChatGroupTx(ctx.db, {
    campaignId: campaign.campaignId,
    actorId,
    chatId,
    chatType: existing?.chatType ?? chatType,
    title: parsed.title ?? existing?.title ?? `Guruh ${chatId}`,
    settings: {
      enabled: parsed.enabled,
      dailyDigest: parsed.dailyDigest,
    },
  });

  return {
    chatId: saved.chatId,
    chatType: saved.chatType,
    title: saved.title,
    score: saved.score,
    participantsCount: Math.max(1, Math.floor(saved.score / 10)),
    stage: computeGroupStage(saved.score),
    topContributors: [],
  };
}

export async function getGroupTree(
  ctx: CoreContext,
  chatId: string,
): Promise<GroupTreeResponse> {
  const group = await findChatGroup(ctx.db, chatId);
  if (!group) {
    throw new AppError("NOT_FOUND", "Group tree not found", 404);
  }
  return {
    chatId: group.chatId,
    chatType: group.chatType,
    title: group.title,
    score: group.score,
    participantsCount: Math.max(1, Math.floor(group.score / 10)),
    stage: computeGroupStage(group.score),
    topContributors: [],
  };
}

export { incrementChatGroupScore };
