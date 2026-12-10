import type { DbClients } from "../pool.js";
import { GLOBAL_SCHEMA_SQL, VAULT_SCHEMA_SQL } from "../schema/global.sql.js";
import { SHARD_SCHEMA_SQL } from "../schema/shards.sql.js";

export async function runMigrations(db: DbClients): Promise<void> {
  await db.global.query(GLOBAL_SCHEMA_SQL);
  await db.vault.query(VAULT_SCHEMA_SQL);

  for (const pool of db.router.getAllPools()) {
    await pool.query(SHARD_SCHEMA_SQL);
  }

  await db.global.query(
    `INSERT INTO migration_log (name) VALUES ($1) ON CONFLICT (name) DO NOTHING`,
    ["0001_initial_phase_b_schema"],
  );
}
