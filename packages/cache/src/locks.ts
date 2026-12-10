import type { Redis } from "ioredis";
import { randomUUID } from "node:crypto";

const RELEASE_LOCK_LUA = `
if redis.call("get", KEYS[1]) == ARGV[1] then
  return redis.call("del", KEYS[1])
else
  return 0
end
`;

export async function acquireLock(
  redis: Redis,
  key: string,
  ttlSeconds: number,
): Promise<string | null> {
  const token = randomUUID();
  const result = await redis.set(key, token, "EX", ttlSeconds, "NX");
  return result === "OK" ? token : null;
}

export async function releaseLock(redis: Redis, key: string, token: string): Promise<boolean> {
  const res = await redis.eval(RELEASE_LOCK_LUA, 1, key, token);
  return res === 1;
}

export async function withLock<T>(
  redis: Redis,
  key: string,
  ttlSeconds: number,
  fn: () => Promise<T>,
): Promise<{ acquired: true; result: T } | { acquired: false }> {
  const token = await acquireLock(redis, key, ttlSeconds);
  if (!token) return { acquired: false };
  try {
    const result = await fn();
    return { acquired: true, result };
  } finally {
    await releaseLock(redis, key, token);
  }
}
