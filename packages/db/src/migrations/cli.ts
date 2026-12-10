import { createDbClients } from "../pool.js";
import { runMigrations } from "./runner.js";

async function main() {
  const db = createDbClients();
  try {
    await runMigrations(db);
    console.log("Sirli Archa DB migrations applied successfully.");
  } finally {
    await db.close();
  }
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
