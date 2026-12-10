import { describe, it, expect } from "vitest";
import { verifyWebhookSecret, buildOpenAppKeyboard } from "./index.js";

describe("telegram helpers", () => {
  it("verifies webhook secret with constant-time compare", () => {
    expect(verifyWebhookSecret("sec-123", "sec-123")).toBe(true);
    expect(verifyWebhookSecret("sec-124", "sec-123")).toBe(false);
    expect(verifyWebhookSecret(undefined, "sec-123")).toBe(false);
  });

  it("builds WebApp inline keyboard with startapp param", () => {
    const kb = buildOpenAppKeyboard("Archani ochish", "https://t.me/bot/app", "ref_123");
    expect(kb.inline_keyboard[0]?.[0]?.web_app?.url).toContain("startapp=ref_123");
  });
});
