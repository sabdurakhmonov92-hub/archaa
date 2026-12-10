import { createHash } from "node:crypto";
import { getOrSetHotJson, invalidateLocalHotKey, RedisKeys } from "@sa/cache";
import {
  AppError,
  type AuthTelegramResponse,
  type BootstrapResponse,
  type Language,
  type ResolveLinkResponse,
  type UpdateProfileRequest,
} from "@sa/contracts";
import { signSessionToken, verifyTelegramInitData } from "@sa/security";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "../campaigns/index.js";
import {
  deleteUserShardData,
  exportAllUserShardData,
  findLinkToken,
  findUserById,
  findUserSummaryById,
  getUserBootstrapMetrics,
  updateUserProfileRow,
  upsertUserFromTelegram,
} from "./repo.js";

function normalizeLang(code?: string): Language {
  if (!code) return "uz";
  return code.toLowerCase().startsWith("ru") ? "ru" : "uz";
}

function computeNextMilestone(friendsCount: number): number {
  if (friendsCount < 7) return 7;
  if (friendsCount < 10) return 10;
  if (friendsCount < 15) return 15;
  return friendsCount + 5;
}

export async function authenticateWithTelegram(
  ctx: CoreContext,
  rawInitData: string,
): Promise<AuthTelegramResponse & { startParam?: string }> {
  const verified = verifyTelegramInitData(rawInitData, ctx.env.BOT_TOKEN);
  const campaign = await getCurrentCampaignState(ctx);
  const fullName = [verified.user.first_name, verified.user.last_name]
    .filter(Boolean)
    .join(" ")
    .trim()
    .slice(0, 120) || "Mehmon";

  const { user, isNewUser } = await upsertUserFromTelegram(ctx.db, campaign.campaignId, {
    tgId: verified.user.id,
    name: fullName,
    username: verified.user.username ?? null,
    lang: normalizeLang(verified.user.language_code),
    isPremium: Boolean(verified.user.is_premium),
  });

  const token = signSessionToken(
    { uid: user.userId, tgId: user.tgId, lang: user.lang },
    ctx.env.JWT_SECRET,
    900,
  );

  return {
    token,
    expiresInSeconds: 900,
    uid: user.userId,
    tgId: user.tgId,
    lang: user.lang,
    isNewUser,
    startParam: verified.startParam,
  };
}

export async function getUserBootstrap(
  ctx: CoreContext,
  userId: string,
): Promise<BootstrapResponse> {
  const cacheKey = RedisKeys.bootstrap(userId);
  const [user, metrics, campaign, flags, lettersUsed, notifsUsed] = await Promise.all([
    findUserById(ctx.db, userId),
    getOrSetHotJson(ctx.redis.cache, cacheKey, 20, () => getUserBootstrapMetrics(ctx.db, userId), 1500),
    getCurrentCampaignState(ctx),
    getEffectiveSystemFlags(ctx),
    ctx.redis.state.get(RedisKeys.rateLimit(userId, "letters_day")),
    ctx.redis.state.get(RedisKeys.notifBudget(userId, new Date().toISOString().slice(0, 10))),
  ]);

  if (!user) {
    throw new AppError("NOT_FOUND", "User not found", 404);
  }

  const friendsCount = metrics.circle.friendsCount;
  const payloadBase = {
    profile: {
      uid: user.userId,
      tgId: user.tgId,
      name: user.name,
      username: user.username,
      lang: user.lang,
      region: user.region,
      activeTree: user.activeTree,
      isPremium: user.isPremium,
    },
    circle: {
      stage: metrics.circle.stage,
      arch: user.activeTree || metrics.circle.arch,
      friendsCount,
      directFriendsCount: metrics.circle.directFriendsCount,
      networkFriendsCount: metrics.circle.networkFriendsCount,
      nextMilestone: computeNextMilestone(friendsCount),
      snowEnabled: friendsCount >= 7,
      starUnlocked: friendsCount >= 10,
      bonfireUnlocked: friendsCount >= 10,
      danceUnlocked: friendsCount >= 15,
    },
    campaign: {
      id: campaign.campaignId,
      phase: campaign.phase,
      opensAt: campaign.opensAt,
      yearSummaryAt: campaign.yearSummaryAt,
    },
    flags,
    limits: {
      lettersPerDayRemaining: Math.max(0, 20 - Number(lettersUsed ?? 0)),
      notificationsRemaining: Math.max(0, 3 - Number(notifsUsed ?? 0)),
    },
    unreadLettersCount: metrics.unreadLettersCount,
    hasQuiz: metrics.hasQuiz,
  };

  const etag = createHash("sha1")
    .update(JSON.stringify(payloadBase))
    .digest("hex")
    .slice(0, 16);

  return {
    ...payloadBase,
    serverTime: new Date().toISOString(),
    etag: `"${etag}"`,
  };
}

export async function invalidateBootstrapCache(ctx: CoreContext, userId: string): Promise<void> {
  const key = RedisKeys.bootstrap(userId);
  await ctx.redis.cache.del(key);
  invalidateLocalHotKey(key);
}

export async function updateProfile(
  ctx: CoreContext,
  userId: string,
  patch: UpdateProfileRequest,
) {
  const updated = await updateUserProfileRow(ctx.db, userId, patch);
  if (!updated) {
    throw new AppError("NOT_FOUND", "User not found", 404);
  }
  await invalidateBootstrapCache(ctx, userId);
  return updated;
}

export async function resolveDeepLinkToken(
  ctx: CoreContext,
  token: string,
): Promise<ResolveLinkResponse> {
  const cached = await ctx.redis.cache.get(RedisKeys.linkToken(token));
  if (cached) {
    return JSON.parse(cached) as ResolveLinkResponse;
  }

  const stored = await findLinkToken(ctx.db.global, token);
  if (stored) {
    const owner = await findUserSummaryById(ctx.db.global, stored.ownerId);
    const res: ResolveLinkResponse = {
      kind: stored.kind,
      targetId: stored.targetId,
      ownerId: stored.ownerId,
      ownerName: owner?.name ?? null,
      metadata: {},
    };
    await ctx.redis.cache.set(RedisKeys.linkToken(token), JSON.stringify(res), "EX", 300);
    return res;
  }

  // Fallback parse prefix tokens: ref_<uid>, quiz_<qid>, letter_<uid>, santa_<code/gid>
  const [prefix, value] = token.split("_");
  if (value && (prefix === "ref" || prefix === "letter" || prefix === "pair")) {
    const owner = await findUserSummaryById(ctx.db.global, value);
    return {
      kind: prefix,
      targetId: value,
      ownerId: owner?.userId ?? value,
      ownerName: owner?.name ?? null,
      metadata: {},
    };
  }
  if (value && (prefix === "quiz" || prefix === "santa")) {
    return {
      kind: prefix,
      targetId: value,
      ownerId: null,
      ownerName: null,
      metadata: {},
    };
  }

  return {
    kind: "unknown",
    targetId: token,
    ownerId: null,
    ownerName: null,
    metadata: {},
  };
}

export async function lookupUserPublicSummary(ctx: CoreContext, userId: string) {
  return findUserSummaryById(ctx.db.global, userId);
}

export async function exportAccount(ctx: CoreContext, userId: string) {
  return exportAllUserShardData(ctx.db, userId);
}

export async function deleteAccount(ctx: CoreContext, userId: string) {
  await deleteUserShardData(ctx.db, userId);
  await invalidateBootstrapCache(ctx, userId);
  return { deleted: true };
}

export { findUserIdByTgId, saveLinkToken, upsertUserFromTelegram } from "./repo.js";
