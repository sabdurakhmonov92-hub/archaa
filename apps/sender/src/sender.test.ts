import { describe, it, expect, vi } from "vitest";
import { PriorityOutboundQueue, deliverOutboundMessage } from "./server.js";
import { TokenBucketLimiter, type TelegramBotClient } from "@sa/telegram";

describe("apps/sender priority queue and rate limiter", () => {
  it("dequeues P1 before P2 before P3", () => {
    const q = new PriorityOutboundQueue();
    q.push({ priority: "P3", tgId: 1, text: "low" });
    q.push({ priority: "P1", tgId: 2, text: "high" });
    q.push({ priority: "P2", tgId: 3, text: "med" });

    expect(q.pop()?.priority).toBe("P1");
    expect(q.pop()?.priority).toBe("P2");
    expect(q.pop()?.priority).toBe("P3");
    expect(q.size()).toBe(0);
  });

  it("delivers messages through TelegramBotClient respecting rate limiter", async () => {
    const sendMessage = vi.fn(async () => ({ ok: true }));
    const mockClient = { sendMessage } as unknown as TelegramBotClient;
    const limiter = new TokenBucketLimiter("paid");

    const res = await deliverOutboundMessage(
      mockClient,
      limiter,
      { priority: "P1", tgId: 12345, text: "Salom!" },
      "https://t.me/sirli_archa_bot/app",
    );
    expect(res.ok).toBe(true);
    expect(sendMessage).toHaveBeenCalledTimes(1);
  });
});
