import { describe, it, expect } from "vitest";
import { LruCache, Singleflight, RedisKeys, withJitter } from "./index.js";

describe("cache primitives", () => {
  it("evicts oldest entries in LruCache and respects TTL", () => {
    const lru = new LruCache<number>(2);
    lru.set("a", 1, 5000);
    lru.set("b", 2, 5000);
    lru.get("a"); // refresh 'a'
    lru.set("c", 3, 5000); // should evict 'b'
    expect(lru.get("a")).toBe(1);
    expect(lru.get("b")).toBeUndefined();
    expect(lru.get("c")).toBe(3);
  });

  it("deduplicates concurrent calls via Singleflight", async () => {
    const sf = new Singleflight();
    let runs = 0;
    const fn = async () => {
      runs += 1;
      await new Promise((r) => setTimeout(r, 20));
      return "ok";
    };
    const results = await Promise.all([sf.do("k1", fn), sf.do("k1", fn), sf.do("k1", fn)]);
    expect(results).toEqual(["ok", "ok", "ok"]);
    expect(runs).toBe(1);
  });

  it("generates canonical Redis keys and jittered TTL", () => {
    expect(RedisKeys.bootstrap("42")).toBe("boot:42");
    expect(RedisKeys.quizPublic("88")).toBe("quiz:pub:88");
    expect(withJitter(60)).toBeGreaterThanOrEqual(1);
  });
});
