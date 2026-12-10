import { z } from "zod";
import { SnowflakeIdSchema } from "../common/id.js";

export const ChatTypeSchema = z.enum(["group", "supergroup", "channel"]);

export const GroupSettingsRequestSchema = z.object({
  enabled: z.boolean(),
  dailyDigest: z.boolean().default(true),
  title: z.string().trim().min(1).max(120).optional(),
});

export const GroupTreeResponseSchema = z.object({
  chatId: z.string(),
  chatType: ChatTypeSchema,
  title: z.string(),
  score: z.number().int().min(0),
  participantsCount: z.number().int().min(0),
  stage: z.number().int().min(0).max(4),
  topContributors: z.array(
    z.object({
      userId: SnowflakeIdSchema,
      name: z.string(),
      score: z.number().int().min(0),
    }),
  ),
});

export type GroupSettingsRequest = z.infer<typeof GroupSettingsRequestSchema>;
export type GroupTreeResponse = z.infer<typeof GroupTreeResponseSchema>;
