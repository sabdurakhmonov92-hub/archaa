import { createHash } from "node:crypto";
import { getOrSetHotJson, invalidateLocalHotKey, RedisKeys } from "@sa/cache";
import {
  AppError,
  SelectTreeRequestSchema,
  type CircleFriendSlot,
  type CircleStateResponse,
  type Language,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import { invalidateBootstrapCache, lookupUserPublicSummary } from "../identity/index.js";
import { getReferralCountsForInviter } from "../referral/index.js";
import {
  countGuessersForOwner,
  getCircleFriends,
  getCircleRow,
  recomputeAndSaveCircle,
  updateActiveTreeInDb,
} from "./repo.js";

const SLOT_COLORS = [
  "#F5C451",
  "#38BDF8",
  "#FB7185",
  "#34D399",
  "#A78BFA",
  "#FBBF24",
  "#F472B6",
  "#2DD4BF",
  "#F87171",
  "#60A5FA",
  "#4ADE80",
  "#C084FC",
  "#FB923C",
  "#22D3EE",
  "#E879F9",
];

export function computeBackendStage(friendsCount: number): number {
  if (friendsCount >= 15) return 3;
  if (friendsCount >= 10) return 2;
  if (friendsCount >= 7) return 1;
  return 0;
}

export function computeVisualStage(friendsCount: number): number {
  if (friendsCount >= 15) return 7;
  if (friendsCount >= 10) return 6;
  if (friendsCount >= 7) return 5;
  if (friendsCount >= 5) return 4;
  if (friendsCount >= 3) return 3;
  if (friendsCount >= 1) return 2;
  return 1;
}

function getStageLabel(stage: number, lang: Language): string {
  const uz = ["Nihol archa", "To'la archa", "Yulduzli gulxan", "Bayram raqsi"];
  const ru = ["Молодая ёлочка", "Нарядная ёлка", "Звёздный костёр", "Праздничный хоровод"];
  return (lang === "ru" ? ru[stage] : uz[stage]) ?? (lang === "ru" ? "Ёлка" : "Archa");
}

function nextMilestone(friendsCount: number): number {
  if (friendsCount < 7) return 7;
  if (friendsCount < 10) return 10;
  if (friendsCount < 15) return 15;
  return friendsCount + 5;
}

export async function recomputeCircleProgress(ctx: CoreContext, ownerId: string): Promise<number> {
  const [guessCount, refCounts, campaign] = await Promise.all([
    countGuessersForOwner(ctx.db, ownerId),
    getReferralCountsForInviter(ctx.db, ownerId),
    getCurrentCampaignState(ctx),
  ]);

  const directFriendsCount = Math.max(guessCount, refCounts.directCount);
  const networkFriendsCount = refCounts.networkCount;
  const friendsCount = directFriendsCount + networkFriendsCount;
  const stage = computeBackendStage(friendsCount);

  await recomputeAndSaveCircle(ctx.db, {
    ownerId,
    campaignId: campaign.campaignId,
    stage,
    friendsCount,
    directFriendsCount,
    networkFriendsCount,
  });

  const key = RedisKeys.circleState(ownerId);
  await ctx.redis.cache.del(key);
  invalidateLocalHotKey(key);
  await invalidateBootstrapCache(ctx, ownerId);

  return friendsCount;
}

export async function getCircleState(
  ctx: CoreContext,
  ownerId: string,
  lang: Language = "uz",
): Promise<CircleStateResponse> {
  const cacheKey = RedisKeys.circleState(ownerId);
  return getOrSetHotJson<CircleStateResponse>(
    ctx.redis.cache,
    cacheKey,
    20,
    async () => {
      const [owner, circle, friends] = await Promise.all([
        lookupUserPublicSummary(ctx, ownerId),
        getCircleRow(ctx.db, ownerId),
        getCircleFriends(ctx.db, ownerId, lang, 15),
      ]);

      if (!owner) {
        throw new AppError("NOT_FOUND", "User not found", 404);
      }

      const friendsCount = circle?.friendsCount ?? friends.length;
      const directFriendsCount = circle?.directFriendsCount ?? friends.length;
      const networkFriendsCount = circle?.networkFriendsCount ?? 0;
      const stage = computeBackendStage(friendsCount);
      const totalSlots = Math.max(7, Math.min(15, friendsCount + 3));

      const slots: CircleFriendSlot[] = [];
      for (let i = 0; i < totalSlots; i++) {
        const f = friends[i];
        slots.push({
          slotIndex: i,
          filled: Boolean(f),
          userId: f?.guesserId ?? null,
          name: f?.guesserName ?? null,
          username: f?.guesserUsername ?? null,
          avatarColor: SLOT_COLORS[i % SLOT_COLORS.length] ?? "#F5C451",
          score: f?.score ?? null,
          wordLabel: f?.wordLabel ?? null,
          joinedAt: f?.createdAt ?? null,
        });
      }

      const body = {
        ownerId,
        ownerName: owner.name,
        archType: circle?.archType ?? "classic",
        progression: {
          stage,
          label: getStageLabel(stage, lang),
          friendsCount,
          directFriendsCount,
          networkFriendsCount,
          nextMilestone: nextMilestone(friendsCount),
          snowEnabled: friendsCount >= 7,
          starUnlocked: friendsCount >= 10,
          bonfireUnlocked: friendsCount >= 10,
          danceUnlocked: friendsCount >= 15,
        },
        slots,
        inviteLink: `https://t.me/${ctx.env.BOT_USERNAME}?start=ref_${ownerId}`,
      };

      const etag = createHash("sha1").update(JSON.stringify(body)).digest("hex").slice(0, 16);
      return { ...body, etag: `"${etag}"` };
    },
    1500,
  );
}

export async function selectTreeSkin(
  ctx: CoreContext,
  userId: string,
  treeSlug: string,
): Promise<{ activeTree: string }> {
  const parsed = SelectTreeRequestSchema.parse({ treeSlug });
  const result = await updateActiveTreeInDb(ctx.db, userId, parsed.treeSlug);
  if (!result.allowed) {
    throw new AppError(
      "PAYMENT_REQUIRED",
      "Tree skin is not unlocked. Purchase it with Telegram Stars first.",
      402,
    );
  }
  const key = RedisKeys.circleState(userId);
  await ctx.redis.cache.del(key);
  invalidateLocalHotKey(key);
  await invalidateBootstrapCache(ctx, userId);
  return { activeTree: parsed.treeSlug };
}
