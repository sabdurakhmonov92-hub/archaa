import { z } from "zod";
import { LanguageSchema, SnowflakeIdSchema } from "../common/id.js";

export const WishRoleSchema = z.enum(["ona", "ota", "dost", "ustoz", "rahbar"]);
export type WishRole = z.infer<typeof WishRoleSchema>;

export const GreetingTemplateSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  styleLabel: z.string(),
  accentColor: z.string(),
  bgGradient: z.string(),
  isPremium: z.boolean(),
});

export const WishItemSchema = z.object({
  id: z.number().int().positive(),
  role: WishRoleSchema,
  lang: LanguageSchema,
  text: z.string(),
});

export const RenderGreetingRequestSchema = z.object({
  templateSlug: z.string().min(1).max(64),
  recipientName: z.string().trim().min(1).max(60),
  role: WishRoleSchema,
  wishText: z.string().trim().min(5).max(400),
  font: z.enum(["classic", "modern", "calligraphy"]).default("classic"),
  lang: LanguageSchema.default("uz"),
});

export const RenderGreetingResponseSchema = z.object({
  greetingId: SnowflakeIdSchema,
  imageUrl: z.string().url(),
  cacheKey: z.string(),
});

export const BulkGreetingRequestSchema = z.object({
  templateSlug: z.string().min(1).max(64),
  role: WishRoleSchema,
  wishText: z.string().trim().min(5).max(400),
  recipientNames: z.array(z.string().trim().min(1).max(60)).min(1).max(10),
  font: z.enum(["classic", "modern", "calligraphy"]).default("classic"),
  lang: LanguageSchema.default("uz"),
});

export const BulkGreetingResponseSchema = z.object({
  batchId: SnowflakeIdSchema,
  items: z.array(
    z.object({
      recipientName: z.string(),
      imageUrl: z.string().url(),
    }),
  ),
});

export type GreetingTemplate = z.infer<typeof GreetingTemplateSchema>;
export type WishItem = z.infer<typeof WishItemSchema>;
export type RenderGreetingRequest = z.infer<typeof RenderGreetingRequestSchema>;
export type RenderGreetingResponse = z.infer<typeof RenderGreetingResponseSchema>;
export type BulkGreetingRequest = z.infer<typeof BulkGreetingRequestSchema>;
