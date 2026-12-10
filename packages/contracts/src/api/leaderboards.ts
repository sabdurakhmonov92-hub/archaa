import { z } from "zod";
import { SnowflakeIdSchema } from "../common/id.js";

export const LeaderboardTypeSchema = z.enum([
  "region",
  "university",
  "office",
  "friends",
]);
export type LeaderboardType = z.infer<typeof LeaderboardTypeSchema>;

export const LeaderboardEntrySchema = z.object({
  rank: z.number().int().positive(),
  id: z.string(),
  name: z.string(),
  subtitle: z.string().nullable(),
  score: z.number().int().min(0),
});

export const LeaderboardResponseSchema = z.object({
  type: LeaderboardTypeSchema,
  scopeId: z.string(),
  globalGoal: z.object({
    title: z.string(),
    currentScore: z.number().int().min(0),
    targetScore: z.number().int().positive(),
    rewardText: z.string(),
  }),
  entries: z.array(LeaderboardEntrySchema),
  myRank: LeaderboardEntrySchema.nullable(),
  generatedAt: z.string().datetime(),
});

export const ReferralStatsResponseSchema = z.object({
  inviteLink: z.string(),
  directInvitedCount: z.number().int().min(0),
  networkInvitedCount: z.number().int().min(0),
  totalFriendsCount: z.number().int().min(0),
  verifiedCount: z.number().int().min(0),
  nextTreeMilestone: z.number().int(),
  kFactorWave: z.number().int().min(1),
});

export const TeamKindSchema = z.enum(["region", "university", "office"]);
export type TeamKind = z.infer<typeof TeamKindSchema>;

export const TeamItemSchema = z.object({
  teamId: SnowflakeIdSchema,
  kind: TeamKindSchema,
  name: z.string(),
  region: z.string().nullable(),
  score: z.number().int().min(0),
  joined: z.boolean(),
});

export const JoinTeamResponseSchema = z.object({
  teamId: SnowflakeIdSchema,
  joined: z.boolean(),
  score: z.number().int().min(0),
});

export type LeaderboardResponse = z.infer<typeof LeaderboardResponseSchema>;
export type ReferralStatsResponse = z.infer<typeof ReferralStatsResponseSchema>;
export type TeamItem = z.infer<typeof TeamItemSchema>;
export type JoinTeamResponse = z.infer<typeof JoinTeamResponseSchema>;
