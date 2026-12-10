import { createHash } from "node:crypto";
import Fastify, { type FastifyInstance } from "fastify";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { z } from "zod";
import { getEnv } from "@sa/config";
import { LanguageSchema, WishRoleSchema } from "@sa/contracts";
import { createLogger, metricsRegistry, type Logger } from "@sa/observability";
import {
  buildFontStripSvg,
  buildGreetingCardSvg,
  buildTemplateGridSvg,
  type CardRenderInput,
} from "./svg-template.js";
import { CardStorage } from "./s3.js";

export { buildGreetingCardSvg, buildTemplateGridSvg, buildFontStripSvg };

const RenderBodySchema = z.object({
  cacheKey: z.string().min(4).max(64).optional(),
  templateSlug: z.string().min(1).max(64).default("emerald-gold"),
  recipientName: z.string().trim().min(1).max(60),
  role: WishRoleSchema.default("dost"),
  wishText: z.string().trim().min(3).max(400),
  font: z.enum(["classic", "modern", "calligraphy"]).default("classic"),
  lang: LanguageSchema.default("uz"),
});

export async function renderCardPng(input: CardRenderInput): Promise<Buffer> {
  const svg = buildGreetingCardSvg(input);
  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1080 },
  });
  const rawPng = resvg.render().asPng();
  return sharp(rawPng).png({ compressionLevel: 8, palette: true }).toBuffer();
}

export async function renderSvgToPng(svg: string, width = 1080): Promise<Buffer> {
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: width } });
  return sharp(resvg.render().asPng()).png({ compressionLevel: 8, palette: true }).toBuffer();
}

export function buildRendererApp(): { app: FastifyInstance; logger: Logger } {
  const env = getEnv();
  const logger = createLogger("sa-renderer");
  const storage = new CardStorage(env);
  const app = Fastify({ logger: false });

  app.get("/healthz", async () => ({ ok: true, role: "renderer" }));

  app.get("/metrics", async (_req, reply) => {
    reply.header("content-type", metricsRegistry.contentType);
    return reply.send(await metricsRegistry.metrics());
  });

  app.post("/render", async (req, reply) => {
    const parsed = RenderBodySchema.parse(req.body);
    const cacheKey =
      parsed.cacheKey ??
      createHash("sha256")
        .update(JSON.stringify(parsed))
        .digest("hex")
        .slice(0, 32);

    const existing = await storage.getPng(cacheKey);
    if (!existing) {
      const png = await renderCardPng(parsed);
      await storage.putPng(cacheKey, png);
    }

    const baseUrl = env.RENDERER_URL.replace(/\/$/, "");
    return reply.send({
      cacheKey,
      imageUrl: `${baseUrl}/cards/${cacheKey}.png`,
    });
  });

  // 12-template grid image (1..12) for Bot Chat Card Studio
  app.get("/cards/grid.png", async (req, reply) => {
    const q = req.query as { lang?: string };
    const lang = LanguageSchema.catch("uz").parse(q.lang ?? "uz");
    const png = await renderSvgToPng(buildTemplateGridSvg(lang), 1080);
    reply.header("content-type", "image/png");
    reply.header("cache-control", "public, max-age=3600");
    return reply.send(png);
  });

  // 3-font side-by-side comparison strip image
  app.get("/cards/fonts.png", async (req, reply) => {
    const q = req.query as Record<string, string | undefined>;
    const parsed = RenderBodySchema.parse({
      templateSlug: q.tpl ?? "ruby-post",
      recipientName: q.name ?? "Sardor",
      role: q.role ?? "dost",
      wishText: q.wish ?? "Yangi yilingiz baxt, sog'lik va quvonchga to'la bo'lsin. Barcha orzularingiz ushalsin!",
      font: "classic",
      lang: q.lang ?? "uz",
    });
    const png = await renderSvgToPng(buildFontStripSvg(parsed), 1044);
    reply.header("content-type", "image/png");
    reply.header("cache-control", "public, max-age=3600");
    return reply.send(png);
  });

  // Direct on-the-fly card preview (used by Telegram inline queries @archa_ai <Ism>)
  app.get("/cards/preview", async (req, reply) => {
    const q = req.query as Record<string, string | undefined>;
    const parsed = RenderBodySchema.parse({
      templateSlug: q.tpl ?? "emerald-gold",
      recipientName: q.name ?? "Do'stim",
      role: q.role ?? "dost",
      wishText: q.wish ?? "Yangi 2027-yil muborak! Sizga cheksiz baxt va omad tilayman!",
      font: q.font ?? "classic",
      lang: q.lang ?? "uz",
    });
    const png = await renderCardPng(parsed);
    reply.header("content-type", "image/png");
    reply.header("cache-control", "public, max-age=86400");
    return reply.send(png);
  });

  app.get("/cards/:filename", async (req, reply) => {
    const { filename } = req.params as { filename: string };
    const key = filename.replace(/\.png$/, "");
    const png = await storage.getPng(key);
    if (!png) {
      return reply.code(404).send({ code: "NOT_FOUND", message: "Card not found" });
    }
    reply.header("content-type", "image/png");
    reply.header("cache-control", "public, max-age=31536000, immutable");
    return reply.send(png);
  });

  return { app, logger };
}

if (process.argv[1]?.endsWith("server.js") || process.argv[1]?.endsWith("server.ts")) {
  const { app, logger } = buildRendererApp();
  const port = Number(process.env.PORT ?? 3005);
  app
    .listen({ port, host: "0.0.0.0" })
    .then(() => logger.info({ port }, "Sirli Archa Renderer listening"))
    .catch((err) => {
      logger.error({ err }, "Renderer failed to start");
      process.exit(1);
    });
}
