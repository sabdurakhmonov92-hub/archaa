import { describe, it, expect } from "vitest";
import { extractShardId } from "@sa/contracts";
import { SnowflakeGenerator, computeLogicalShardFromTgId } from "./index.js";

describe("shard router and snowflake IDs", () => {
  it("embeds and extracts logical shard 0..1023 accurately", () => {
    const gen = new SnowflakeGenerator();
    for (const shard of [0, 1, 42, 511, 512, 1023]) {
      const id = gen.nextId(shard);
      expect(extractShardId(id)).toBe(shard);
    }
  });

  it("deterministically maps tgId to logical shard", () => {
    const s1 = computeLogicalShardFromTgId(123456789);
    const s2 = computeLogicalShardFromTgId(123456789);
    expect(s1).toBe(s2);
    expect(s1).toBeGreaterThanOrEqual(0);
    expect(s1).toBeLessThan(1024);
  });
});
