import { z } from "zod";
import { SnowflakeIdSchema } from "../common/id.js";

export const PairCompareRequestSchema = z.object({
  partnerUserId: SnowflakeIdSchema,
});

export const PairCompareResponseSchema = z.object({
  partnerUserId: SnowflakeIdSchema,
  partnerName: z.string(),
  partnerUsername: z.string().nullable(),
  compatibilityPercent: z.number().int().min(0).max(100),
  matchedCount: z.number().int().min(0),
  totalCompared: z.number().int().min(0),
  sharedTraits: z.array(z.string()),
});

export const YearSummaryResponseSchema = z.object({
  unlocked: z.boolean(),
  unlocksAt: z.string().datetime(),
  summary: z
    .object({
      bestFriendName: z.string().nullable(),
      bestFriendScore: z.number().int().min(0),
      topWords: z.array(z.string()),
      circleFriendsCount: z.number().int().min(0),
      lettersReceived: z.number().int().min(0),
      teamRank: z.number().int().nullable(),
      teamName: z.string().nullable(),
    })
    .nullable(),
});

export type PairCompareRequest = z.infer<typeof PairCompareRequestSchema>;
export type PairCompareResponse = z.infer<typeof PairCompareResponseSchema>;
export type YearSummaryResponse = z.infer<typeof YearSummaryResponseSchema>;
