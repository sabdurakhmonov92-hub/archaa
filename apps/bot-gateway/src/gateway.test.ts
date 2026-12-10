import { describe, it, expect, vi } from "vitest";
import { getEnv } from "@sa/config";
import { buildBotGatewayApp } from "./server.js";
import {
  buildFontSelectKeyboard,
  buildInlineGreetingResults,
  buildStartMenuKeyboard,
  buildStartWelcomeText,
  buildTemplateGridKeyboard,
  syncBotMenuButton,
} from "./bot.js";

describe("apps/bot-gateway", () => {
  it("verifies webhook secret, deduplicates updates, and publishes to Redpanda", async () => {
    const env = getEnv({ NODE_ENV: "test", WEBHOOK_SECRET: "test-secret-123" });
    const seen = new Set<string>();
    const publishRaw = vi.fn(async () => undefined);

    const { app, close } = buildBotGatewayApp({
      env,
      redisState: {
        set: vi.fn(async (k: string) => {
          if (seen.has(k)) return null;
          seen.add(k);
          return "OK";
        }),
      },
      producer: { publishRaw },
    });

    const bad = await app.inject({
      method: "POST",
      url: "/webhook",
      headers: { "x-telegram-bot-api-secret-token": "wrong" },
      payload: { update_id: 10 },
    });
    expect(bad.statusCode).toBe(401);

    const ok1 = await app.inject({
      method: "POST",
      url: "/webhook",
      headers: { "x-telegram-bot-api-secret-token": "test-secret-123" },
      payload: {
        update_id: 10,
        message: { chat: { id: 777, type: "private" }, from: { id: 777, first_name: "Ali" }, text: "/start" },
      },
    });
    expect(ok1.statusCode).toBe(200);
    expect(publishRaw).toHaveBeenCalledTimes(1);

    // Duplicate update_id is ACKed without re-publishing
    const ok2 = await app.inject({
      method: "POST",
      url: "/webhook",
      headers: { "x-telegram-bot-api-secret-token": "test-secret-123" },
      payload: { update_id: 10 },
    });
    expect(ok2.statusCode).toBe(200);
    expect(ok2.json().duplicate).toBe(true);
    expect(publishRaw).toHaveBeenCalledTimes(1);

    const inline = buildInlineGreetingResults("Madina", env);
    expect(inline).toHaveLength(3);

    expect(buildStartWelcomeText()).toContain("Kim seni yaxshiroq bilsa");
    expect(buildStartMenuKeyboard(env).inline_keyboard).toHaveLength(4);
    expect(buildTemplateGridKeyboard().inline_keyboard).toHaveLength(3);
    expect(buildFontSelectKeyboard().inline_keyboard[0]).toHaveLength(3);

    const setChatMenuButton = vi.fn(async () => true);
    await syncBotMenuButton(
      { api: { setChatMenuButton } } as unknown as Parameters<typeof syncBotMenuButton>[0],
      getEnv({ NODE_ENV: "test", MINIAPP_URL: "https://archaa-ai.web.app" }),
    );
    expect(setChatMenuButton).toHaveBeenCalledWith({
      menu_button: {
        type: "web_app",
        text: "🎄 Archa",
        web_app: { url: "https://archaa-ai.web.app" },
      },
    });

    await close();
  });
});
