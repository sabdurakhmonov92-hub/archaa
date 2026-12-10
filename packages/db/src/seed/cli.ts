import { createDbClients } from "../pool.js";
import { runSeed } from "./runner.js";

async function main() {
  const db = createDbClients();
  try {
    const counts = await runSeed(db);
    console.log("Sirli Archa DB seed completed:", counts);
  } finally {
    await db.close();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
