import { Pool, type PoolClient } from "pg";
import { ShardMap } from "./shard/map.js";
import { ShardRouter } from "./shard/router.js";

export interface DbClients {
  global: Pool;
  vault: Pool;
  router: ShardRouter;
  close: () => Promise<void>;
}

function parsePoolMax(raw: string | undefined, fallback: number): number {
  const n = Number(raw);
  return Number.isFinite(n) && n >= 1 ? Math.min(200, Math.floor(n)) : fallback;
}

export function createDbClients(env: Record<string, string | undefined> = process.env): DbClients {
  const globalUrl =
    env.DATABASE_URL_GLOBAL ?? "postgresql://sirli:sirli_dev@localhost:5432/sirli_archa";
  const vaultUrl = env.DATABASE_URL_VAULT ?? globalUrl;
  const globalMax = parsePoolMax(env.DB_POOL_MAX_GLOBAL, 25);
  const vaultMax = parsePoolMax(env.DB_POOL_MAX_VAULT, 10);
  const shardMax = parsePoolMax(env.DB_POOL_MAX_SHARD, 25);

  const global = new Pool({
    connectionString: globalUrl,
    max: globalMax,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

  const vault =
    vaultUrl === globalUrl
      ? global
      : new Pool({
          connectionString: vaultUrl,
          max: vaultMax,
          idleTimeoutMillis: 30_000,
          connectionTimeoutMillis: 5_000,
        });

  const router = new ShardRouter(ShardMap.fromEnv(env), shardMax);

  return {
    global,
    vault,
    router,
    close: async () => {
      await router.close();
      await Promise.allSettled([
        global.end(),
        vault !== global ? vault.end() : Promise.resolve(),
      ]);
    },
  };
}

export async function withTransaction<T>(
  pool: Pool,
  fn: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const res = await fn(client);
    await client.query("COMMIT");
    return res;
  } catch (err) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}
