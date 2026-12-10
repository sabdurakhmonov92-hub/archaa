import { Redis } from "ioredis";
import { LruCache } from "./lru.js";
import { Singleflight } from "./singleflight.js";

export interface DualRedisClients {
  cache: Redis;
  state: Redis;
  close: () => Promise<void>;
}

export function createRedisClients(cacheUrl: string, stateUrl: string): DualRedisClients {
  const cache = new Redis(cacheUrl, {
    maxRetriesPerRequest: 2,
    enableReadyCheck: true,
    lazyConnect: false,
  });
  const state = new Redis(stateUrl, {
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    lazyConnect: false,
  });

  return {
    cache,
    state,
    close: async () => {
      await Promise.allSettled([cache.quit(), state.quit()]);
    },
  };
}

/**
 * Adds +/-15% jitter to TTL seconds to avoid synchronized cache stampedes.
 */
export function withJitter(ttlSeconds: number): number {
  const delta = Math.max(1, Math.floor(ttlSeconds * 0.15));
  const offset = Math.floor(Math.random() * (delta * 2 + 1)) - delta;
  return Math.max(1, ttlSeconds + offset);
}

const SLIDING_WINDOW_LUA = `
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("EXPIRE", KEYS[1], tonumber(ARGV[1]))
end
return current
`;

export async function checkRateLimit(
  stateRedis: Redis,
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<{ allowed: boolean; current: number; retryAfterSeconds: number }> {
  const current = Number(await stateRedis.eval(SLIDING_WINDOW_LUA, 1, key, windowSeconds));
  if (current > limit) {
    const ttl = await stateRedis.ttl(key);
    return {
      allowed: false,
      current,
      retryAfterSeconds: ttl > 0 ? ttl : windowSeconds,
    };
  }
  return { allowed: true, current, retryAfterSeconds: 0 };
}

const localLru = new LruCache<string>(10_000);
const hotKeyFlight = new Singleflight();

/**
 * Three-layer hot-key protection:
 * 1. In-process L1 LRU (1-2s)
 * 2. Singleflight deduplication
 * 3. Redis cache with TTL jitter
 */
export async function getOrSetHotJson<T>(
  cacheRedis: Redis,
  key: string,
  ttlSeconds: number,
  loader: () => Promise<T>,
  l1TtlMs = 1500,
): Promise<T> {
  const l1Hit = localLru.get(key);
  if (l1Hit !== undefined) {
    return JSON.parse(l1Hit) as T;
  }

  return hotKeyFlight.do(key, async () => {
    const l1Retry = localLru.get(key);
    if (l1Retry !== undefined) {
      return JSON.parse(l1Retry) as T;
    }

    const redisHit = await cacheRedis.get(key);
    if (redisHit !== null) {
      localLru.set(key, redisHit, l1TtlMs);
      return JSON.parse(redisHit) as T;
    }

    const fresh = await loader();
    const serialized = JSON.stringify(fresh);
    await cacheRedis.set(key, serialized, "EX", withJitter(ttlSeconds));
    localLru.set(key, serialized, l1TtlMs);
    return fresh;
  });
}

export function invalidateLocalHotKey(key: string): void {
  localLru.delete(key);
}
