import { z } from "zod";
import { SnowflakeIdSchema } from "../common/id.js";

export const HintTypeSchema = z.enum(["anonymous", "emoji", "initial", "named"]);
export const LetterStatusSchema = z.enum([
  "moderation",
  "sealed",
  "unlocked",
  "blocked",
]);

export const CreateLetterRequestSchema = z.object({
  toUserId: SnowflakeIdSchema,
  text: z.string().trim().min(3).max(1500),
  hintType: HintTypeSchema.default("anonymous"),
  hintText: z.string().trim().max(160).optional(),
  deliverAt: z.string().datetime().optional(),
  isSelfNote: z.boolean().default(false),
});

export const CreateLetterResponseSchema = z.object({
  capsuleId: SnowflakeIdSchema,
  status: LetterStatusSchema,
  deliverAt: z.string().datetime(),
});

export const InboxLetterItemSchema = z.object({
  capsuleId: SnowflakeIdSchema,
  hintType: HintTypeSchema,
  hintText: z.string().nullable(),
  senderDisplay: z.string().nullable(),
  status: LetterStatusSchema,
  deliverAt: z.string().datetime(),
  guessAttemptsLeft: z.number().int().min(0).max(2),
  guessedCorrectly: z.boolean(),
  text: z.string().nullable(),
  replyText: z.string().nullable(),
  createdAt: z.string().datetime(),
});

export const InboxResponseSchema = z.object({
  opensAt: z.string().datetime(),
  isMidnightUnlocked: z.boolean(),
  items: z.array(InboxLetterItemSchema),
  totalCount: z.number().int().min(0),
});

export const GuessWhoRequestSchema = z.object({
  candidateUserId: SnowflakeIdSchema,
});

export const GuessWhoResponseSchema = z.object({
  correct: z.boolean(),
  attemptsLeft: z.number().int().min(0).max(2),
  revealedName: z.string().nullable(),
});

export const ReplyLetterRequestSchema = z.object({
  text: z.string().trim().min(1).max(500),
});

export const ReportContentRequestSchema = z.object({
  targetType: z.enum(["capsule", "greeting", "user"]),
  targetId: SnowflakeIdSchema,
  reason: z.enum(["spam", "abuse", "harassment", "personal_data", "other"]),
  comment: z.string().trim().max(300).optional(),
});

export const PreloadCapsuleItemSchema = z.object({
  capsuleId: SnowflakeIdSchema,
  ciphertext: z.string(),
  wrappedKey: z.string(),
  hintType: HintTypeSchema,
  hintText: z.string().nullable(),
  senderDisplay: z.string().nullable(),
  deliverAt: z.string().datetime(),
  guessAttemptsLeft: z.number().int().min(0).max(2),
  guessedCorrectly: z.boolean(),
});

export const PreloadLettersResponseSchema = z.object({
  campaignId: z.number().int(),
  manifestUrl: z.string(),
  items: z.array(PreloadCapsuleItemSchema),
  revokedCapsuleIds: z.array(SnowflakeIdSchema),
  generatedAt: z.string().datetime(),
});

export const BlockUserRequestSchema = z.object({
  blockedUserId: SnowflakeIdSchema,
});

export type CreateLetterRequest = z.infer<typeof CreateLetterRequestSchema>;
export type CreateLetterResponse = z.infer<typeof CreateLetterResponseSchema>;
export type InboxLetterItem = z.infer<typeof InboxLetterItemSchema>;
export type InboxResponse = z.infer<typeof InboxResponseSchema>;
export type GuessWhoResponse = z.infer<typeof GuessWhoResponseSchema>;
export type ReportContentRequest = z.infer<typeof ReportContentRequestSchema>;
export type PreloadCapsuleItem = z.infer<typeof PreloadCapsuleItemSchema>;
export type PreloadLettersResponse = z.infer<typeof PreloadLettersResponseSchema>;
export type BlockUserRequest = z.infer<typeof BlockUserRequestSchema>;
