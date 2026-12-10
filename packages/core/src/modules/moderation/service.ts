import {
  AdminModerateReportSchema,
  AdminVaultRevealRequestSchema,
  AppError,
  BlockUserRequestSchema,
  ReportContentRequestSchema,
  type AdminVaultRevealResponse,
} from "@sa/contracts";
import { writeAuditLog } from "@sa/security";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import {
  checkBlockExists,
  fetchOpenReportsAcrossShards,
  insertBlockRow,
  insertReportTx,
  resolveReportOnShard,
} from "./repo.js";
import type { ModerationCheckResult } from "./types.js";

const BLOCKED_PATTERNS = [
  /\b(kill|suicide|bomb|terror|nazi)\b/i,
  /\b(o'ldir|o'zingni o'ldir|portlat)\b/i,
  /\b(убить|суицид|теракт|бомба)\b/i,
  /(https?:\/\/[^\s]+)/i,
  /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/, // Card number PII
];

const REVIEW_PATTERNS = [
  /\+998\s?\d{2}\s?\d{3}[\s-]?\d{2}[\s-]?\d{2}/,
  /@[a-zA-Z0-9_]{5,}/,
];

export function moderateText(text: string): ModerationCheckResult {
  const reasons: string[] = [];
  for (const pat of BLOCKED_PATTERNS) {
    if (pat.test(text)) {
      reasons.push(`blocked_pattern:${pat.source.slice(0, 24)}`);
    }
  }
  if (reasons.length > 0) {
    return { verdict: "blocked", reasons };
  }

  for (const pat of REVIEW_PATTERNS) {
    if (pat.test(text)) {
      reasons.push(`review_pattern:${pat.source.slice(0, 24)}`);
    }
  }
  if (reasons.length > 0) {
    return { verdict: "pending", reasons };
  }

  return { verdict: "approved", reasons: [] };
}

export async function reportContent(
  ctx: CoreContext,
  reporterId: string,
  input: unknown,
): Promise<{ reportId: string; status: "open" }> {
  const parsed = ReportContentRequestSchema.parse(input);
  const campaign = await getCurrentCampaignState(ctx);
  const reportId = await insertReportTx(ctx.db, {
    campaignId: campaign.campaignId,
    reporterId,
    targetType: parsed.targetType,
    targetId: parsed.targetId,
    reason: parsed.reason,
    comment: parsed.comment,
  });
  return { reportId, status: "open" };
}

export async function blockUser(
  ctx: CoreContext,
  blockerId: string,
  input: unknown,
): Promise<{ blocked: true }> {
  const parsed = BlockUserRequestSchema.parse(input);
  if (parsed.blockedUserId === blockerId) {
    throw new AppError("BAD_REQUEST", "Cannot block yourself", 400);
  }
  await insertBlockRow(ctx.db, blockerId, parsed.blockedUserId);
  return { blocked: true };
}

export async function isUserBlocked(
  ctx: CoreContext,
  blockerId: string,
  senderId: string,
): Promise<boolean> {
  return checkBlockExists(ctx.db, blockerId, senderId);
}

export async function getModerationQueue(ctx: CoreContext, limit = 50) {
  return fetchOpenReportsAcrossShards(ctx.db, limit);
}

export async function resolveModerationReport(
  ctx: CoreContext,
  reportId: string,
  adminActor: string,
  input: unknown,
) {
  const parsed = AdminModerateReportSchema.parse(input);
  await resolveReportOnShard(ctx.db, reportId, parsed.decision, adminActor);
  await writeAuditLog(ctx.db.global, {
    actorId: adminActor,
    action: `report.${parsed.decision}`,
    targetType: "report",
    targetId: reportId,
    reason: parsed.note,
  });
  return { reportId, decision: parsed.decision };
}

export async function dualControlRevealSender(
  ctx: CoreContext,
  primaryActorId: string,
  input: unknown,
): Promise<AdminVaultRevealResponse> {
  const parsed = AdminVaultRevealRequestSchema.parse(input);
  if (parsed.secondApproverId === primaryActorId) {
    throw new AppError(
      "FORBIDDEN",
      "Dual-control violation: secondApproverId must differ from primary actor",
      403,
    );
  }

  const senderId = await ctx.vault.resolveSenderId(parsed.capsuleId);
  if (!senderId) {
    throw new AppError("NOT_FOUND", "Capsule sender mapping not found in vault", 404);
  }

  await writeAuditLog(ctx.db.global, {
    actorId: primaryActorId,
    action: "vault.dual_control_reveal",
    targetType: "capsule",
    targetId: parsed.capsuleId,
    reason: parsed.reason,
    metadata: {
      secondApproverId: parsed.secondApproverId,
      revealedSenderId: senderId,
    },
  });

  return {
    capsuleId: parsed.capsuleId,
    senderId,
    primaryActorId,
    secondApproverId: parsed.secondApproverId,
    auditedAt: new Date().toISOString(),
  };
}
