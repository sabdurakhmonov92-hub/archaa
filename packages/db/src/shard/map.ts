import { SHARD_COUNT } from "@sa/contracts";

export interface ShardRangeMapping {
  clusterId: number;
  startShard: number;
  endShard: number;
  connectionString: string;
}

export class ShardMap {
  private readonly shardToCluster: number[];
  private readonly clusters = new Map<number, string>();

  constructor(mappings: ShardRangeMapping[]) {
    this.shardToCluster = new Array<number>(SHARD_COUNT).fill(0);
    for (const m of mappings) {
      this.clusters.set(m.clusterId, m.connectionString);
      for (let s = m.startShard; s <= m.endShard; s++) {
        if (s >= 0 && s < SHARD_COUNT) {
          this.shardToCluster[s] = m.clusterId;
        }
      }
    }
  }

  getClusterId(logicalShard: number): number {
    if (logicalShard < 0 || logicalShard >= SHARD_COUNT) {
      throw new RangeError(`Invalid logical shard: ${logicalShard}`);
    }
    return this.shardToCluster[logicalShard] ?? 0;
  }

  getClusterUrls(): Map<number, string> {
    return this.clusters;
  }

  static fromEnv(env: Record<string, string | undefined> = process.env): ShardMap {
    const primaryUrl =
      env.DATABASE_URL_SHARD_0 ?? "postgresql://sirli:sirli_dev@localhost:5432/sirli_archa";
    const indexed: Array<{ idx: number; url: string }> = [{ idx: 0, url: primaryUrl }];
    for (const [key, value] of Object.entries(env)) {
      const m = /^DATABASE_URL_SHARD_(\d+)$/.exec(key);
      if (!m || !value) continue;
      const idx = Number(m[1]);
      if (idx > 0 && Number.isInteger(idx)) indexed.push({ idx, url: value });
    }
    indexed.sort((a, b) => a.idx - b.idx);

    const urls: string[] = [];
    for (const item of indexed) {
      if (!urls.includes(item.url)) urls.push(item.url);
    }

    const total = Math.max(1, Math.min(SHARD_COUNT, urls.length));
    const mappings: ShardRangeMapping[] = [];
    for (let i = 0; i < total; i++) {
      mappings.push({
        clusterId: i,
        startShard: Math.floor((i * SHARD_COUNT) / total),
        endShard: Math.floor(((i + 1) * SHARD_COUNT) / total) - 1,
        connectionString: urls[i]!,
      });
    }
    return new ShardMap(mappings);
  }
}
