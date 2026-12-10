import { randomBytes } from "node:crypto";
import {
  AppError,
  CreateSantaGroupRequestSchema,
  JoinSantaRequestSchema,
  SantaQaMessageRequestSchema,
  type DrawSantaResponse,
  type SantaGroupResponse,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "../campaigns/index.js";
import { lookupUserPublicSummary } from "../identity/index.js";
import { dispatchNotification } from "../notifications/index.js";
import {
  addSantaMember,
  createSantaGroupTx,
  findSantaGroupById,
  getMySantaAssignment,
  getMySantaGiver,
  insertSantaQa,
  listSantaMembers,
  listSantaQa,
  resolveSantaGroupIdByCode,
  saveSantaDrawsTx,
} from "./repo.js";
import type { SantaAssignment, SantaMemberRow } from "./types.js";

/**
 * Computes a valid Hamiltonian cycle across all members respecting
 * exclusion rules (nobody gets themselves or an excluded member).
 */
export function solveHamiltonianCycle(members: SantaMemberRow[]): SantaAssignment[] {
  if (members.length < 3) {
    throw new AppError("BAD_REQUEST", "At least 3 members are required for Secret Santa draw", 400);
  }

  // Fisher-Yates shuffle for randomized fairness
  const pool = [...members];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]!;
    pool[i] = pool[j]!;
    pool[j] = tmp;
  }

  const n = pool.length;
  const start = pool[0]!;
  const path: SantaMemberRow[] = [start];
  const used = new Set<string>([start.userId]);

  function canGive(giver: SantaMemberRow, recipient: SantaMemberRow): boolean {
    if (giver.userId === recipient.userId) return false;
    return !giver.exclusions.includes(recipient.userId);
  }

  function backtrack(): boolean {
    if (path.length === n) {
      const last = path[path.length - 1]!;
      return canGive(last, start);
    }
    const current = path[path.length - 1]!;
    for (const candidate of pool) {
      if (!used.has(candidate.userId) && canGive(current, candidate)) {
        used.add(candidate.userId);
        path.push(candidate);
        if (backtrack()) return true;
        path.pop();
        used.delete(candidate.userId);
      }
    }
    return false;
  }

  if (!backtrack()) {
    throw new AppError(
      "CONFLICT",
      "Could not satisfy all Secret Santa exclusion constraints",
      409,
    );
  }

  const assignments: SantaAssignment[] = [];
  for (let i = 0; i < n; i++) {
    const giver = path[i]!;
    const recipient = path[(i + 1) % n]!;
    assignments.push({
      giverId: giver.userId,
      giverName: giver.name,
      recipientId: recipient.userId,
      recipientName: recipient.name,
    });
  }
  return assignments;
}

export async function createSantaGroup(
  ctx: CoreContext,
  organizerId: string,
  input: unknown,
): Promise<SantaGroupResponse> {
  const flags = await getEffectiveSystemFlags(ctx);
  if (!flags.santa) {
    throw new AppError("DEGRADED_MODE", "Secret Santa is disabled in degraded mode", 503);
  }

  const parsed = CreateSantaGroupRequestSchema.parse(input);
  const [organizer, campaign] = await Promise.all([
    lookupUserPublicSummary(ctx, organizerId),
    getCurrentCampaignState(ctx),
  ]);

  const inviteCode = `QOR-${randomBytes(3).toString("hex").toUpperCase()}`;
  const revealAt = parsed.revealAt ? new Date(parsed.revealAt) : new Date(campaign.opensAt);

  const group = await createSantaGroupTx(ctx.db, {
    organizerId,
    organizerName: organizer?.name ?? "Tashkilotchi",
    organizerUsername: organizer?.username ?? null,
    title: parsed.title,
    inviteCode,
    budgetHint: parsed.budgetHint ?? null,
    revealAt,
  });

  const members = await listSantaMembers(ctx.db, group.groupId);
  return {
    groupId: group.groupId,
    title: group.title,
    organizerId: group.organizerId,
    inviteCode: group.inviteCode,
    status: group.status,
    revealAt: group.revealAt,
    members: members.map((m) => ({ userId: m.userId, name: m.name, username: m.username })),
    myAssignedRecipient: null,
  };
}

export async function joinSantaGroup(
  ctx: CoreContext,
  userId: string,
  groupIdOrCode: string,
  input?: unknown,
): Promise<SantaGroupResponse> {
  let targetGroupId = groupIdOrCode;
  if (input && typeof input === "object" && "inviteCode" in input) {
    const parsed = JoinSantaRequestSchema.parse(input);
    const resolved = await resolveSantaGroupIdByCode(ctx.db, parsed.inviteCode);
    if (!resolved) {
      throw new AppError("NOT_FOUND", "Secret Santa invite code not found", 404);
    }
    targetGroupId = resolved;
  } else if (groupIdOrCode.startsWith("QOR-")) {
    const resolved = await resolveSantaGroupIdByCode(ctx.db, groupIdOrCode);
    if (!resolved) {
      throw new AppError("NOT_FOUND", "Secret Santa invite code not found", 404);
    }
    targetGroupId = resolved;
  }

  const group = await findSantaGroupById(ctx.db, targetGroupId);
  if (!group) {
    throw new AppError("NOT_FOUND", "Secret Santa group not found", 404);
  }
  if (group.status !== "open") {
    throw new AppError("CONFLICT", "Secret Santa draw already completed", 409);
  }

  const user = await lookupUserPublicSummary(ctx, userId);
  await addSantaMember(ctx.db, {
    groupId: group.groupId,
    userId,
    name: user?.name ?? "Ishtirokchi",
    username: user?.username ?? null,
  });

  return getSantaGroupDetails(ctx, userId, group.groupId);
}

export async function getSantaGroupDetails(
  ctx: CoreContext,
  viewerId: string,
  groupIdOrCode: string,
): Promise<SantaGroupResponse> {
  const groupId = groupIdOrCode.startsWith("QOR-")
    ? ((await resolveSantaGroupIdByCode(ctx.db, groupIdOrCode)) ?? groupIdOrCode)
    : groupIdOrCode;

  const group = await findSantaGroupById(ctx.db, groupId);
  if (!group) {
    throw new AppError("NOT_FOUND", "Secret Santa group not found", 404);
  }

  const [members, assignment] = await Promise.all([
    listSantaMembers(ctx.db, group.groupId),
    getMySantaAssignment(ctx.db, group.groupId, viewerId),
  ]);

  return {
    groupId: group.groupId,
    title: group.title,
    organizerId: group.organizerId,
    inviteCode: group.inviteCode,
    status: group.status,
    revealAt: group.revealAt,
    members: members.map((m) => ({ userId: m.userId, name: m.name, username: m.username })),
    myAssignedRecipient: assignment,
  };
}

export async function drawSantaGroup(
  ctx: CoreContext,
  organizerId: string,
  groupId: string,
): Promise<DrawSantaResponse> {
  const group = await findSantaGroupById(ctx.db, groupId);
  if (!group) {
    throw new AppError("NOT_FOUND", "Secret Santa group not found", 404);
  }
  if (group.organizerId !== organizerId) {
    throw new AppError("FORBIDDEN", "Only the organizer can trigger the Secret Santa draw", 403);
  }
  if (group.status !== "open") {
    throw new AppError("CONFLICT", "Draw has already been completed", 409);
  }

  const [members, campaign] = await Promise.all([
    listSantaMembers(ctx.db, groupId),
    getCurrentCampaignState(ctx),
  ]);
  const assignments = solveHamiltonianCycle(members);

  await saveSantaDrawsTx(ctx.db, {
    campaignId: campaign.campaignId,
    groupId,
    actorId: organizerId,
    assignments,
  });

  // Notify every participant via P1 notification
  for (const a of assignments) {
    const memberUser = await lookupUserPublicSummary(ctx, a.giverId);
    if (memberUser) {
      await dispatchNotification(ctx, {
        userId: memberUser.userId,
        tgId: memberUser.tgId,
        priority: "P1",
        template: "santa_drawn",
        lang: memberUser.lang,
        vars: { title: group.title },
      }).catch(() => undefined);
    }
  }

  return {
    groupId,
    status: "drawn",
    participantCount: assignments.length,
    drawnAt: new Date().toISOString(),
  };
}

export async function postSantaQaMessage(
  ctx: CoreContext,
  senderId: string,
  groupId: string,
  input: unknown,
) {
  const parsed = SantaQaMessageRequestSchema.parse(input);
  const group = await findSantaGroupById(ctx.db, groupId);
  if (!group) {
    throw new AppError("NOT_FOUND", "Secret Santa group not found", 404);
  }
  if (group.status === "open") {
    throw new AppError("CONFLICT", "Run Secret Santa draw before exchanging Q&A", 409);
  }

  const qaId = await insertSantaQa(ctx.db, {
    groupId,
    senderId,
    targetRole: parsed.targetRole,
    text: parsed.text,
  });

  const target =
    parsed.targetRole === "recipient"
      ? await getMySantaAssignment(ctx.db, groupId, senderId)
      : await getMySantaGiver(ctx.db, groupId, senderId);

  if (target) {
    const targetUser = await lookupUserPublicSummary(ctx, target.userId);
    if (targetUser) {
      await dispatchNotification(ctx, {
        userId: targetUser.userId,
        tgId: targetUser.tgId,
        priority: "P2",
        template: "santa_qa",
        lang: targetUser.lang,
        vars: { title: group.title, text: parsed.text },
      }).catch(() => undefined);
    }
  }

  return { qaId, sent: true };
}

export async function getSantaQaMessages(
  ctx: CoreContext,
  viewerId: string,
  groupId: string,
) {
  const [assignment, giver, rows] = await Promise.all([
    getMySantaAssignment(ctx.db, groupId, viewerId),
    getMySantaGiver(ctx.db, groupId, viewerId),
    listSantaQa(ctx.db, groupId),
  ]);

  return rows
    .filter((r) => {
      if (r.senderId === viewerId) return true;
      if (r.targetRole === "recipient" && giver && r.senderId === giver.userId) return true;
      if (r.targetRole === "giver" && assignment && r.senderId === assignment.userId) return true;
      return false;
    })
    .map((r) => ({
      qaId: r.qaId,
      groupId: r.groupId,
      targetRole: r.targetRole,
      text: r.text,
      isMine: r.senderId === viewerId,
      createdAt: r.createdAt,
    }));
}
