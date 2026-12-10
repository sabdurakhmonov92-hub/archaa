/** Lite mode: renderer on port 3005 (card previews only; no MinIO needed). */
import { buildRendererApp } from "./server.js";

const { app, logger } = buildRendererApp();
const port = Number(process.env.RENDERER_PORT ?? 3005);
await app.listen({ port, host: "127.0.0.1" });
logger.info({ port }, "Sirli Archa Renderer (lite) listening");
