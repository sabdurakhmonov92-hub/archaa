import { Pool } from "pg";
import { createHash } from "node:crypto";
import { extractShardId, SHARD_BITS, SHARD_COUNT, SEQUENCE_BITS } from "@sa/contracts";
import { ShardMap } from "./map.js";

// Custom epoch: 2026-01-01T00:00:00Z
const SA_EPOCH_MS = 1767225600000n;

export class SnowflakeGenerator {
  private lastTs = 0n;
  private sequence = 0n;

  nextId(shardId: number): string {
    if (shardId < 0 || shardId >= SHARD_COUNT) {
      throw new RangeError(`Shard ID must be 0..${SHARD_COUNT - 1}`);
    }

    let now = BigInt(Date.now()) - SA_EPOCH_MS;
    if (now < 0n) now = 0n;

    if (now === this.lastTs) {
      this.sequence = (this.sequence + 1n) & ((1n << SEQUENCE_BITS) - 1n);
      if (this.sequence === 0n) {
        while (now <= this.lastTs) {
          now = BigInt(Date.now()) - SA_EPOCH_MS;
        }
      }
    } else {
      this.sequence = 0n;
    }

    this.lastTs = now;
    const id =
      (now << (SHARD_BITS + SEQUENCE_BITS)) |
      (BigInt(shardId) << SEQUENCE_BITS) |
      this.sequence;
    return id.toString();
  }
}

export function computeLogicalShardFromTgId(tgId: number | string): number {
  const digest = createHash("sha256").update(String(tgId)).digest();
  return digest.readUInt16BE(0) % SHARD_COUNT;
}

export class ShardRouter {
  private readonly pools = new Map<number, Pool>();
  private readonly map: ShardMap;
  public readonly snowflake = new SnowflakeGenerator();

  constructor(map: ShardMap, maxPoolConnections = 10) {
    this.map = map;
    for (const [clusterId, url] of map.getClusterUrls().entries()) {
      this.pools.set(
        clusterId,
        new Pool({
          connectionString: url,
          max: maxPoolConnections,
          idleTimeoutMillis: 30_000,
          connectionTimeoutMillis: 5_000,
        }),
      );
    }
  }

  getPoolForShard(logicalShard: number): Pool {
    const clusterId = this.map.getClusterId(logicalShard);
    const pool = this.pools.get(clusterId);
    if (!pool) {
      throw new Error(`No pool configured for cluster ${clusterId}`);
    }
    return pool;
  }

  getPoolForId(id: string | bigint): Pool {
    const shard = extractShardId(id);
    return this.getPoolForShard(shard);
  }

  getAllPools(): Pool[] {
    return Array.from(this.pools.values());
  }

  nextIdForTgUser(tgId: number | string): string {
    const shard = computeLogicalShardFromTgId(tgId);
    return this.snowflake.nextId(shard);
  }

  nextIdCoLocated(ownerId: string): string {
    const shard = extractShardId(ownerId);
    return this.snowflake.nextId(shard);
  }

  async close(): Promise<void> {
    await Promise.allSettled(Array.from(this.pools.values()).map((p) => p.end()));
  }
}
