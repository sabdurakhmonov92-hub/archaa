import { checkRateLimit, RedisKeys } from "@sa/cache";
import { isMidnightUnlocked, isSubmissionFrozen } from "@sa/config";
import {
  AppError,
  CreateLetterRequestSchema,
  GuessWhoRequestSchema,
  ReplyLetterRequestSchema,
  type CreateLetterResponse,
  type GuessWhoResponse,
  type InboxResponse,
  type PreloadLettersResponse,
} from "@sa/contracts";
import { decryptCapsuleWithCrk, deriveMidnightCrk, encryptCapsuleWithCrk } from "@sa/security";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import { invalidateBootstrapCache, lookupUserPublicSummary } from "../identity/index.js";
import { isUserBlocked, moderateText } from "../moderation/index.js";
import { dispatchNotification } from "../notifications/index.js";
import {
  findCapsuleById,
  insertCapsuleTx,
  listRecipientCapsules,
  listRevokedCapsuleIds,
  recordGuessWhoOutcome,
  saveCapsuleReplyTx,
} from "./repo.js";

export async function createLetter(
  ctx: CoreContext,
  senderId: string,
  input: unknown,
): Promise<CreateLetterResponse> {
  const parsed = CreateLetterRequestSchema.parse(input);
  const campaign = await getCurrentCampaignState(ctx);

  if (isSubmissionFrozen() || campaign.phase === "pre_midnight") {
    throw new AppError(
      "LOCKED_UNTIL_MIDNIGHT",
      "New letter submissions are closed during midnight freeze (23:00–00:00).",
      423,
    );
  }

  const recipient = await lookupUserPublicSummary(ctx, parsed.toUserId);
  if (!recipient) {
    throw new AppError("NOT_FOUND", "Recipient not found", 404);
  }

  const blocked = await isUserBlocked(ctx, parsed.toUserId, senderId);
  if (blocked) {
    throw new AppError("FORBIDDEN", "Cannot send letter to this recipient", 403);
  }

  const rl = await checkRateLimit(
    ctx.redis.state,
    RedisKeys.rateLimit(senderId, "letters_day"),
    20,
    86400,
  );
  if (!rl.allowed) {
    throw new AppError("RATE_LIMITED", "Daily letter limit (20) reached", 429, {
      retryAfterSeconds: rl.retryAfterSeconds,
    });
  }

  const modResult = moderateText(parsed.text);
  if (modResult.verdict === "blocked") {
    throw new AppError("MODERATION_BLOCKED", "Letter rejected by safety filter", 422, {
      reasons: modResult.reasons,
    });
  }

  const sender = await lookupUserPublicSummary(ctx, senderId);
  const crkHex = deriveMidnightCrk(ctx.env.CRK_MASTER_SECRET, campaign.campaignId);
  const encrypted = encryptCapsuleWithCrk(parsed.text, crkHex);

  const deliverAt = parsed.deliverAt ? new Date(parsed.deliverAt) : new Date(campaign.opensAt);
  const capsuleId = ctx.db.router.nextIdCoLocated(parsed.toUserId);
  const status = modResult.verdict === "pending" ? "moderation" : "sealed";
  const senderDisplay =
    parsed.hintType === "named" ? (sender?.name ?? "Do'st") : null;

  await ctx.vault.storeMapping(capsuleId, senderId);

  await insertCapsuleTx(ctx.db, {
    capsuleId,
    recipientId: parsed.toUserId,
    senderId,
    campaignId: campaign.campaignId,
    ciphertext: encrypted.ciphertext,
    wrappedKey: encrypted.wrappedKey,
    hintType: parsed.hintType,
    hintText: parsed.hintText ?? null,
    senderDisplay,
    deliverAt,
    status,
    moderationLabel: modResult.verdict,
    isSelfNote: parsed.isSelfNote,
  });

  await invalidateBootstrapCache(ctx, parsed.toUserId);

  if (!parsed.isSelfNote && parsed.toUserId !== senderId) {
    await dispatchNotification(ctx, {
      userId: recipient.userId,
      tgId: recipient.tgId,
      priority: "P2",
      template: "capsule_received",
      lang: recipient.lang,
      vars: { capsuleId },
    }).catch(() => undefined);
  }

  return {
    capsuleId,
    status,
    deliverAt: deliverAt.toISOString(),
  };
}

export async function getLettersInbox(
  ctx: CoreContext,
  recipientId: string,
): Promise<InboxResponse> {
  const [campaign, rows] = await Promise.all([
    getCurrentCampaignState(ctx),
    listRecipientCapsules(ctx.db, recipientId),
  ]);

  const now = new Date();
  const globalUnlocked =
    campaign.phase === "midnight_unlock" ||
    campaign.phase === "post_holiday" ||
    isMidnightUnlocked(now);
  const crkHex = deriveMidnightCrk(ctx.env.CRK_MASTER_SECRET, campaign.campaignId);

  const items = rows.map((row) => {
    const itemUnlocked =
      globalUnlocked ||
      row.status === "unlocked" ||
      now.getTime() >= new Date(row.deliverAt).getTime();

    let text: string | null = null;
    if (itemUnlocked && row.status !== "moderation" && row.status !== "blocked") {
      try {
        text = decryptCapsuleWithCrk(
          { ciphertext: row.ciphertext, wrappedKey: row.wrappedKey },
          crkHex,
        );
      } catch {
        text = null;
      }
    }

    return {
      capsuleId: row.capsuleId,
      hintType: row.hintType,
      hintText: row.hintText,
      senderDisplay: row.senderDisplay,
      status: itemUnlocked && row.status === "sealed" ? ("unlocked" as const) : row.status,
      deliverAt: row.deliverAt,
      guessAttemptsLeft: row.guessAttemptsLeft,
      guessedCorrectly: row.guessedCorrectly,
      text,
      replyText: row.replyText,
      createdAt: row.createdAt,
    };
  });

  return {
    opensAt: campaign.opensAt,
    isMidnightUnlocked: globalUnlocked,
    items,
    totalCount: items.length,
  };
}

export async function getPreloadLettersBundle(
  ctx: CoreContext,
  recipientId: string,
): Promise<PreloadLettersResponse> {
  const [campaign, rows, revoked] = await Promise.all([
    getCurrentCampaignState(ctx),
    listRecipientCapsules(ctx.db, recipientId),
    listRevokedCapsuleIds(ctx.db, recipientId),
  ]);

  return {
    campaignId: campaign.campaignId,
    manifestUrl: `${ctx.env.CDN_BASE_URL}/manifests/manifest-${campaign.campaignId}.json`,
    items: rows
      .filter((r) => r.status === "sealed" || r.status === "unlocked")
      .map((r) => ({
        capsuleId: r.capsuleId,
        ciphertext: r.ciphertext,
        wrappedKey: r.wrappedKey,
        hintType: r.hintType,
        hintText: r.hintText,
        senderDisplay: r.senderDisplay,
        deliverAt: r.deliverAt,
        guessAttemptsLeft: r.guessAttemptsLeft,
        guessedCorrectly: r.guessedCorrectly,
      })),
    revokedCapsuleIds: revoked,
    generatedAt: new Date().toISOString(),
  };
}

export async function guessWhoSentLetter(
  ctx: CoreContext,
  recipientId: string,
  capsuleId: string,
  input: unknown,
): Promise<GuessWhoResponse> {
  const parsed = GuessWhoRequestSchema.parse(input);
  const capsule = await findCapsuleById(ctx.db, capsuleId);
  if (!capsule || capsule.recipientId !== recipientId) {
    throw new AppError("NOT_FOUND", "Capsule not found", 404);
  }
  if (capsule.guessAttemptsLeft <= 0) {
    throw new AppError("NO_GUESS_ATTEMPTS", "No guess attempts left for this letter", 409);
  }

  const trueSenderId = await ctx.vault.resolveSenderId(capsuleId);
  const correct = Boolean(trueSenderId && trueSenderId === parsed.candidateUserId);
  let revealedName: string | null = null;

  if (correct && trueSenderId) {
    const sender = await lookupUserPublicSummary(ctx, trueSenderId);
    revealedName = sender?.name ?? "Do'st";
  }

  const attemptsLeft = await recordGuessWhoOutcome(ctx.db, capsuleId, correct, revealedName);
  return {
    correct,
    attemptsLeft,
    revealedName,
  };
}

export async function replyToLetter(
  ctx: CoreContext,
  recipientId: string,
  capsuleId: string,
  input: unknown,
): Promise<{ ok: true; replyText: string }> {
  const parsed = ReplyLetterRequestSchema.parse(input);
  const capsule = await findCapsuleById(ctx.db, capsuleId);
  if (!capsule || capsule.recipientId !== recipientId) {
    throw new AppError("NOT_FOUND", "Capsule not found", 404);
  }

  const campaign = await getCurrentCampaignState(ctx);
  const unlocked =
    campaign.phase === "midnight_unlock" ||
    campaign.phase === "post_holiday" ||
    Date.now() >= new Date(capsule.deliverAt).getTime();

  if (!unlocked) {
    throw new AppError(
      "LOCKED_UNTIL_MIDNIGHT",
      "Cannot reply before the capsule unlocks at midnight",
      423,
    );
  }

  await saveCapsuleReplyTx(ctx.db, {
    capsuleId,
    recipientId,
    campaignId: campaign.campaignId,
    replyText: parsed.text,
  });

  return { ok: true, replyText: parsed.text };
}

export { countTotalCapsulesForRecipient } from "./repo.js";
