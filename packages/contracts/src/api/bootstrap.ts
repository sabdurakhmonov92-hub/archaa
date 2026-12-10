import { z } from "zod";
import { LanguageSchema, SnowflakeIdSchema } from "../common/id.js";

export const DegradationLevelSchema = z.enum(["L0", "L1", "L2", "L3"]);
export type DegradationLevel = z.infer<typeof DegradationLevelSchema>;

export const CampaignPhaseSchema = z.enum([
  "open",
  "pre_midnight",
  "midnight_unlock",
  "post_holiday",
]);
export type CampaignPhase = z.infer<typeof CampaignPhaseSchema>;

export const BootstrapResponseSchema = z.object({
  profile: z.object({
    uid: SnowflakeIdSchema,
    tgId: z.number().int(),
    name: z.string(),
    username: z.string().nullable(),
    lang: LanguageSchema,
    region: z.string().nullable(),
    activeTree: z.string(),
    isPremium: z.boolean(),
  }),
  circle: z.object({
    stage: z.number().int().min(0).max(3),
    arch: z.string(),
    friendsCount: z.number().int().min(0),
    directFriendsCount: z.number().int().min(0),
    networkFriendsCount: z.number().int().min(0),
    nextMilestone: z.number().int(),
    snowEnabled: z.boolean(),
    starUnlocked: z.boolean(),
    bonfireUnlocked: z.boolean(),
    danceUnlocked: z.boolean(),
  }),
  campaign: z.object({
    id: z.number().int(),
    phase: CampaignPhaseSchema,
    opensAt: z.string().datetime(),
    yearSummaryAt: z.string().datetime(),
  }),
  flags: z.object({
    degradationLevel: DegradationLevelSchema,
    greetings: z.boolean(),
    teams: z.boolean(),
    santa: z.boolean(),
    pair: z.boolean(),
    groups: z.boolean(),
    shop: z.boolean(),
  }),
  limits: z.object({
    lettersPerDayRemaining: z.number().int().min(0),
    notificationsRemaining: z.number().int().min(0),
  }),
  unreadLettersCount: z.number().int().min(0),
  hasQuiz: z.boolean(),
  serverTime: z.string().datetime(),
  etag: z.string(),
});

export const AuthTelegramRequestSchema = z.object({
  initData: z.string().min(1),
  startParam: z.string().max(128).optional(),
});

export const AuthTelegramResponseSchema = z.object({
  token: z.string(),
  expiresInSeconds: z.number().int().positive(),
  uid: SnowflakeIdSchema,
  tgId: z.number().int(),
  lang: LanguageSchema,
  isNewUser: z.boolean(),
});

export const UpdateProfileRequestSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  lang: LanguageSchema.optional(),
  region: z.string().trim().min(1).max(64).nullable().optional(),
});

export const ResolveLinkResponseSchema = z.object({
  kind: z.enum(["ref", "quiz", "letter", "santa", "pair", "unknown"]),
  targetId: z.string(),
  ownerId: SnowflakeIdSchema.nullable(),
  ownerName: z.string().nullable(),
  metadata: z.record(z.unknown()).default({}),
});

export type BootstrapResponse = z.infer<typeof BootstrapResponseSchema>;
export type AuthTelegramRequest = z.infer<typeof AuthTelegramRequestSchema>;
export type AuthTelegramResponse = z.infer<typeof AuthTelegramResponseSchema>;
export type UpdateProfileRequest = z.infer<typeof UpdateProfileRequestSchema>;
export type ResolveLinkResponse = z.infer<typeof ResolveLinkResponseSchema>;
