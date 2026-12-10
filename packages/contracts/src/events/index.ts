import { z } from "zod";
import { LanguageSchema, SnowflakeIdSchema } from "../common/id.js";

export const EventTypeSchema = z.enum([
  "UserSeen",
  "QuizCreated",
  "QuizCompleted",
  "GuessDone",
  "WordVoted",
  "CircleChanged",
  "EyesUnlocked",
  "CapsuleCreated",
  "CapsuleOpened",
  "GreetingRendered",
  "PairCompared",
  "GroupJoined",
  "ChannelJoined",
  "TeamScoreChanged",
  "SantaDrawn",
  "PurchaseDone",
  "NotificationRequested",
  "NotificationSent",
  "CapsuleModerated",
  "ModerationFlagged",
  "ConfigChanged",
  "ReferralCounted",
]);

export type DomainEventType = z.infer<typeof EventTypeSchema>;

export const EventEnvelopeSchema = z.object({
  event_id: z.string().uuid(),
  type: EventTypeSchema,
  campaign_id: z.number().int().positive(),
  actor_id: SnowflakeIdSchema,
  occurred_at: z.string().datetime(),
  schema_version: z.number().int().positive().default(1),
  payload: z.record(z.unknown()),
});

export type EventEnvelope<TPayload = Record<string, unknown>> = Omit<
  z.infer<typeof EventEnvelopeSchema>,
  "payload"
> & {
  payload: TPayload;
};

export const QuizCreatedPayloadSchema = z.object({
  owner_id: SnowflakeIdSchema,
  quiz_id: SnowflakeIdSchema,
  lang: LanguageSchema,
  answered: z.number().int(),
  self_word: z.number().int(),
});

export const GuessDonePayloadSchema = z.object({
  owner_id: SnowflakeIdSchema,
  quiz_id: SnowflakeIdSchema,
  guesser_id: SnowflakeIdSchema,
  guesser_name: z.string(),
  guesser_username: z.string().nullable(),
  score: z.number().int(),
  max: z.number().int(),
  word_id: z.number().int().optional(),
});

export const CapsuleCreatedPayloadSchema = z.object({
  recipient_id: SnowflakeIdSchema,
  capsule_id: SnowflakeIdSchema,
  hint_type: z.string(),
  deliver_at: z.string().datetime(),
  moderation: z.enum(["pending", "approved", "blocked"]),
});

export const CircleChangedPayloadSchema = z.object({
  owner_id: SnowflakeIdSchema,
  stage: z.number().int().min(0).max(3),
  friends_count: z.number().int().min(0),
  direct_friends_count: z.number().int().min(0),
  network_friends_count: z.number().int().min(0),
});

export const NotificationRequestedPayloadSchema = z.object({
  user_id: SnowflakeIdSchema,
  tg_id: z.number().int(),
  priority: z.enum(["P1", "P2", "P3"]),
  template: z.string(),
  lang: LanguageSchema.default("uz"),
  vars: z.record(z.union([z.string(), z.number()])),
});

export const ReferralCountedPayloadSchema = z.object({
  inviter_id: SnowflakeIdSchema,
  parent_inviter_id: SnowflakeIdSchema.nullable(),
  invitee_id: SnowflakeIdSchema,
  depth: z.number().int().min(1).max(15),
  counted: z.boolean(),
});

export const PurchaseDonePayloadSchema = z.object({
  user_id: SnowflakeIdSchema,
  purchase_id: SnowflakeIdSchema,
  sku: z.string(),
  stars: z.number().int(),
});
