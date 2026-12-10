import { z } from "zod";

/**
 * 64-bit Snowflake ID represented as decimal string over JSON/HTTP
 * to avoid IEEE-754 precision loss in JavaScript/browsers.
 * Bit layout: [1 unused][41 timestamp ms][10 logical shard 0..1023][12 sequence 0..4095]
 */
export const SnowflakeIdSchema = z
  .string()
  .regex(/^\d{1,20}$/, "Must be a valid 64-bit numeric ID string");

export type SnowflakeId = z.infer<typeof SnowflakeIdSchema>;

export const SHARD_COUNT = 1024;
export const SHARD_BITS = 10n;
export const SEQUENCE_BITS = 12n;
export const SHARD_MASK = (1n << SHARD_BITS) - 1n;

export function extractShardId(id: string | bigint): number {
  const numeric = typeof id === "bigint" ? id : BigInt(id);
  return Number((numeric >> SEQUENCE_BITS) & SHARD_MASK);
}

export const LanguageSchema = z.enum(["uz", "ru"]);
export type Language = z.infer<typeof LanguageSchema>;
