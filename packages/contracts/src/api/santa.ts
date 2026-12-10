import { z } from "zod";
import { SnowflakeIdSchema } from "../common/id.js";

export const CreateSantaGroupRequestSchema = z.object({
  title: z.string().trim().min(2).max(80),
  revealAt: z.string().datetime().optional(),
  budgetHint: z.string().trim().max(60).optional(),
});

export const SantaGroupResponseSchema = z.object({
  groupId: SnowflakeIdSchema,
  title: z.string(),
  organizerId: SnowflakeIdSchema,
  inviteCode: z.string(),
  status: z.enum(["open", "drawn", "revealed"]),
  revealAt: z.string().datetime(),
  members: z.array(
    z.object({
      userId: SnowflakeIdSchema,
      name: z.string(),
      username: z.string().nullable(),
    }),
  ),
  myAssignedRecipient: z
    .object({
      userId: SnowflakeIdSchema,
      name: z.string(),
    })
    .nullable(),
});

export const SantaQaMessageRequestSchema = z.object({
  text: z.string().trim().min(1).max(400),
  targetRole: z.enum(["giver", "recipient"]),
});

export const JoinSantaRequestSchema = z.object({
  inviteCode: z.string().trim().min(4).max(32),
});

export const DrawSantaResponseSchema = z.object({
  groupId: SnowflakeIdSchema,
  status: z.enum(["drawn"]),
  participantCount: z.number().int().min(3),
  drawnAt: z.string().datetime(),
});

export const SantaQaItemSchema = z.object({
  qaId: SnowflakeIdSchema,
  groupId: SnowflakeIdSchema,
  targetRole: z.enum(["giver", "recipient"]),
  text: z.string(),
  isMine: z.boolean(),
  createdAt: z.string().datetime(),
});

export type CreateSantaGroupRequest = z.infer<typeof CreateSantaGroupRequestSchema>;
export type SantaGroupResponse = z.infer<typeof SantaGroupResponseSchema>;
export type SantaQaMessageRequest = z.infer<typeof SantaQaMessageRequestSchema>;
export type JoinSantaRequest = z.infer<typeof JoinSantaRequestSchema>;
export type DrawSantaResponse = z.infer<typeof DrawSantaResponseSchema>;
export type SantaQaItem = z.infer<typeof SantaQaItemSchema>;
