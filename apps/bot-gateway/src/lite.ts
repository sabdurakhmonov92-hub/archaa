/**
 * Unified Lite mode:
 * - Serves the compiled Mini App static bundle (apps/miniapp/dist)
 * - Exposes live authenticated REST API (/api/*) backed by atomic JSON persistence
 * - Proxies greeting card images (/cards/*) to the local renderer (RENDERER_URL)
 * - Runs the Telegram bot (long polling with auto-reconnect, or webhook when BOT_WEBHOOK_MODE=1)
 *
 * No Docker, Redis, Redpanda, or PostgreSQL required.
 */
import { InlineKeyboard } from "grammy";
import { getEnv } from "@sa/config";
import { createLogger } from "@sa/observability";
import { addMiniAppButton, createGrammyBot, syncBotMenuButton } from "./bot.js";
import { buildLiteHttpApp } from "./liteApi.js";
import { flushReferralStoreSync } from "./referralStore.js";

const env = getEnv();
const logger = createLogger("sa-bot-lite");

if (env.BOT_TOKEN.includes("REPLACE") || env.BOT_TOKEN.includes("placeholder")) {
  logger.error("BOT_TOKEN .env faylida to'g'ri kiritilmagan");
  process.exit(1);
}

const bot = createGrammyBot(env);
let resolvedUsername = env.BOT_USERNAME.replace(/^@/, "");
let pollingActive = false;
let lastPollingError: string | null = null;
let shuttingDown = false;

bot.catch(async (err) => {
  logger.error({ err: err.error, updateId: err.ctx?.update?.update_id }, "Bot handler error");
  if (err.ctx?.chat?.type === "private") {
    await err.ctx
      .reply("⚠️ Kichik xatolik yuz berdi. Iltimos, /start ni qayta bosing.")
      .catch(() => undefined);
  }
});

const httpPort = Number(
  process.env.LITE_PORT ?? (env.NODE_ENV === "production" ? process.env.PORT : undefined) ?? 3001,
);

const app = buildLiteHttpApp({
  env,
  botUsername: resolvedUsername,
  getPollingStatus: () => ({ active: pollingActive, lastError: lastPollingError }),
  notifyUser: async (tgId, html, startParam, buttonLabel) => {
    const kb = buttonLabel
      ? addMiniAppButton(new InlineKeyboard(), buttonLabel, env, startParam, true)
      : undefined;
    await bot.api.sendMessage(tgId, html, {
      parse_mode: "HTML",
      ...(kb ? { reply_markup: kb } : {}),
    });
  },
  handleWebhookUpdate:
    process.env.BOT_WEBHOOK_MODE === "1"
      ? async (update) => {
          await bot.handleUpdate(update as Parameters<typeof bot.handleUpdate>[0]);
        }
      : undefined,
  onError: (err, context) => logger.warn({ err, context }, "Lite API warning"),
});

await app.listen({ port: httpPort, host: "0.0.0.0", backlog: 4096 });
logger.info(
  { port: httpPort, miniappUrl: env.MINIAPP_URL, rendererUrl: env.RENDERER_URL },
  "Unified Lite HTTP + API server listening",
);

async function registerBotCommandsAndMenu() {
  try {
    const me = await bot.api.getMe();
    resolvedUsername = me.username ?? resolvedUsername;
    await bot.api.setMyCommands([
      { command: "start", description: "🎄 Archani ochish va menyu" },
      { command: "havola", description: "🔗 Referal va maktub havolalari" },
      { command: "stat", description: "📊 Real statistika va reyting" },
      { command: "operatsiyalar", description: "🧾 Ball va operatsiyalar tarixi" },
      { command: "maktublar", description: "💌 Muhrlangan 2027 maktublar" },
      { command: "help", description: "ℹ️ Yordam va bonus qoidalari" },
    ]);
    await syncBotMenuButton(bot, env).catch((err) =>
      logger.warn({ err }, "Failed to sync menu button"),
    );
    logger.info({ username: resolvedUsername }, "Telegram bot metadata initialized");
  } catch (err) {
    logger.warn({ err }, "Could not initialize bot commands on first attempt");
  }
}

async function runBotLoop() {
  if (process.env.BOT_WEBHOOK_MODE === "1" && env.WEBHOOK_URL) {
    await bot.init();
    await registerBotCommandsAndMenu();
    await bot.api.setWebhook(env.WEBHOOK_URL, { secret_token: env.WEBHOOK_SECRET });
    pollingActive = true;
    logger.info({ webhookUrl: env.WEBHOOK_URL }, "Lite bot running in webhook mode");
    return;
  }

  let delayMs = 2000;
  while (!shuttingDown) {
    try {
      await registerBotCommandsAndMenu();
      await bot.api.deleteWebhook({ drop_pending_updates: false });
      pollingActive = true;
      lastPollingError = null;
      delayMs = 2000;
      logger.info({ username: resolvedUsername }, "Lite bot polling started");
      await bot.start({
        drop_pending_updates: false,
        onStart: (info) => {
          resolvedUsername = info.username ?? resolvedUsername;
          pollingActive = true;
        },
      });
    } catch (err) {
      pollingActive = false;
      lastPollingError = err instanceof Error ? err.message : String(err);
      logger.error({ err, retryInMs: delayMs }, "Bot polling disconnected; retrying");
      if (shuttingDown) break;
      await new Promise((r) => setTimeout(r, delayMs));
      delayMs = Math.min(30_000, delayMs * 2);
    }
  }
}

void runBotLoop();

const shutdown = async () => {
  shuttingDown = true;
  pollingActive = false;
  await Promise.allSettled([bot.stop(), app.close()]);
  flushReferralStoreSync();
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
