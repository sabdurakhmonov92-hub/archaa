import { getEnv } from "@sa/config";
import { buildApiApp } from "./app.js";

async function main() {
  const env = getEnv();
  const port = Number(process.env.PORT ?? 3000);
  const { app, ctx, close } = await buildApiApp({ env });

  await app.listen({ port, host: "0.0.0.0", backlog: 4096 });
  ctx.logger.info({ port }, "Sirli Archa API server listening");

  const shutdown = async () => {
    ctx.logger.info("Shutting down API server...");
    await close();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error("Fatal API error:", err);
  process.exit(1);
});
