import { z } from "zod";

export const AppRoleSchema = z.enum([
  "api",
  "bot-gateway",
  "worker",
  "sender",
  "scheduler",
  "renderer",
  "admin",
  "miniapp",
]);

export type AppRole = z.infer<typeof AppRoleSchema>;

export const BaseEnvSchema = z.object({
  ROLE: AppRoleSchema.default("api"),
  NODE_ENV: z.enum(["development", "staging", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  BOT_TOKEN: z.string().min(10).default("123456789:dev-bot-token-placeholder"),
  BOT_USERNAME: z.string().min(1).default("sirli_archa_bot"),
  WEBHOOK_SECRET: z.string().min(8).default("dev-webhook-secret"),
  WEBHOOK_URL: z.string().optional(),
  MINIAPP_URL: z.string().url().default("https://t.me/sirli_archa_bot/app"),
  RENDERER_URL: z.string().url().default("http://localhost:3005"),
  JWT_SECRET: z.string().min(16).default("dev-jwt-secret-minimum-32-characters"),
  VAULT_MASTER_KEY: z
    .string()
    .length(64)
    .default("0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"),
  CRK_MASTER_SECRET: z.string().min(16).default("dev-crk-master-secret-change-in-prod"),
  DATABASE_URL_GLOBAL: z
    .string()
    .default("postgresql://sirli:sirli_dev@localhost:5432/sirli_archa"),
  DATABASE_URL_SHARD_0: z
    .string()
    .default("postgresql://sirli:sirli_dev@localhost:5432/sirli_archa"),
  DATABASE_URL_SHARD_1: z.string().optional(),
  DATABASE_URL_VAULT: z
    .string()
    .default("postgresql://sirli:sirli_dev@localhost:5432/sirli_archa"),
  REDIS_CACHE_URL: z.string().default("redis://localhost:6379/0"),
  REDIS_STATE_URL: z.string().default("redis://localhost:6380/0"),
  REDPANDA_BROKERS: z.string().default("localhost:19092"),
  S3_ENDPOINT: z.string().default("http://localhost:9000"),
  S3_BUCKET: z.string().default("sirli-archa"),
  S3_ACCESS_KEY: z.string().default("minioadmin"),
  S3_SECRET_KEY: z.string().default("minioadmin"),
  CDN_BASE_URL: z.string().default("http://localhost:9000/sirli-archa"),
  SENDER_MODE: z.enum(["free", "paid"]).default("free"),
  QUIET_HOURS_START: z.coerce.number().int().min(0).max(23).default(22),
  QUIET_HOURS_END: z.coerce.number().int().min(0).max(23).default(8),
  ADMIN_BASIC_USER: z.string().default("admin"),
  ADMIN_BASIC_PASS: z.string().default("dev-admin-pass"),
  ADMIN_TOTP_SECRET: z.string().default("JBSWY3DPEHPK3PXP"),
});

export type BaseEnv = z.infer<typeof BaseEnvSchema>;

let cachedEnv: BaseEnv | null = null;

export function getEnv(source: Record<string, string | undefined> = process.env): BaseEnv {
  if (cachedEnv && source === process.env) {
    return cachedEnv;
  }
  const parsed = BaseEnvSchema.parse(source);
  if (source === process.env) {
    cachedEnv = parsed;
  }
  return parsed;
}
