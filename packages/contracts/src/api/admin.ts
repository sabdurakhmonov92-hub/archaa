import { z } from "zod";
import { CampaignPhaseSchema, DegradationLevelSchema } from "./bootstrap.js";
import { SnowflakeIdSchema } from "../common/id.js";

export const AdminFlagUpdateSchema = z.object({
  degradationLevel: DegradationLevelSchema.optional(),
  greetings: z.boolean().optional(),
  teams: z.boolean().optional(),
  santa: z.boolean().optional(),
  pair: z.boolean().optional(),
  groups: z.boolean().optional(),
  shop: z.boolean().optional(),
  rollouts: z.record(z.number().int().min(0).max(100)).optional(),
});

export const AdminCampaignUpdateSchema = z.object({
  phase: CampaignPhaseSchema,
});

export const AdminModerateReportSchema = z.object({
  decision: z.enum(["approve", "block", "dismiss"]),
  note: z.string().trim().max(300).optional(),
});

export const AdminVaultRevealRequestSchema = z.object({
  capsuleId: SnowflakeIdSchema,
  secondApproverId: z.string().trim().min(2).max(64),
  reason: z.string().trim().min(10).max(500),
});

export const AdminVaultRevealResponseSchema = z.object({
  capsuleId: SnowflakeIdSchema,
  senderId: SnowflakeIdSchema,
  primaryActorId: z.string(),
  secondApproverId: z.string(),
  auditedAt: z.string().datetime(),
});

export type AdminFlagUpdate = z.infer<typeof AdminFlagUpdateSchema>;
export type AdminCampaignUpdate = z.infer<typeof AdminCampaignUpdateSchema>;
export type AdminModerateReport = z.infer<typeof AdminModerateReportSchema>;
export type AdminVaultRevealRequest = z.infer<typeof AdminVaultRevealRequestSchema>;
export type AdminVaultRevealResponse = z.infer<typeof AdminVaultRevealResponseSchema>;
