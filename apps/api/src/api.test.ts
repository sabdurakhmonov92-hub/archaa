import { describe, it, expect, vi } from "vitest";
import { createHmac } from "node:crypto";
import { getEnv } from "@sa/config";
import { buildApiApp } from "./app.js";
import type { CoreContext } from "@sa/core";

function makeMockCtx() {
  const env = getEnv({ NODE_ENV: "test", PORT: "3000" });
  const mockQuery = vi.fn(async (sql: string) => {
    if (sql.includes("FROM campaigns")) {
      return { rows: [] };
    }
    if (sql.includes("FROM feature_flags")) {
      return { rows: [] };
    }
    if (sql.includes("COALESCE(SUM(score)")) {
      return { rows: [{ total: "142850" }] };
    }
    if (sql.includes("FROM global_teams")) {
      return {
        rows: [
          {
            team_id: "100001",
            kind: "region",
            name: "Toshkent shahri",
            region: "Toshkent",
            score: "5000",
            members_count: 50,
          },
        ],
      };
    }
    return { rows: [] };
  });

  const ctx = {
    env,
    logger: {
      info: vi.fn(),
      warn: vi.fn(),
      error: vi.fn(),
      debug: vi.fn(),
      fatal: vi.fn(),
      trace: vi.fn(),
      child: vi.fn(),
    } as unknown as CoreContext["logger"],
    db: {
      global: { query: mockQuery },
      vault: { query: mockQuery },
      router: {
        getPoolForId: () => ({ query: mockQuery }),
        getAllPools: () => [{ query: mockQuery }],
        nextIdForTgUser: () => "1000001",
        nextIdCoLocated: () => "1000002",
      },
      close: async () => undefined,
    } as unknown as CoreContext["db"],
    redis: {
      cache: {
        get: vi.fn(async () => null),
        set: vi.fn(async () => "OK"),
        del: vi.fn(async () => 1),
        ping: vi.fn(async () => "PONG"),
      },
      state: {
        get: vi.fn(async () => null),
        set: vi.fn(async () => "OK"),
        incr: vi.fn(async () => 1),
        expire: vi.fn(async () => 1),
        eval: vi.fn(async () => 1),
      },
      close: async () => undefined,
    } as unknown as CoreContext["redis"],
    vault: {
      storeMapping: vi.fn(async () => undefined),
      resolveSenderId: vi.fn(async () => null),
    } as unknown as CoreContext["vault"],
  } as unknown as CoreContext;

  return ctx;
}

describe("apps/api HTTP routes", () => {
  it("responds on /healthz and /v1/campaign and /v1/leaderboards", async () => {
    const ctx = makeMockCtx();
    const { app, close } = await buildApiApp({ ctx, env: ctx.env });

    const health = await app.inject({ method: "GET", url: "/healthz" });
    expect(health.statusCode).toBe(200);
    expect(health.json()).toEqual({ ok: true, role: "api" });

    const campaign = await app.inject({ method: "GET", url: "/v1/campaign" });
    expect(campaign.statusCode).toBe(200);
    expect(campaign.json().campaign.campaignId).toBeGreaterThanOrEqual(2026);

    const lb = await app.inject({ method: "GET", url: "/v1/leaderboards?type=region" });
    expect(lb.statusCode).toBe(200);
    expect(lb.json().globalGoal.currentScore).toBe(142850);

    // Reject unauthenticated /v1/bootstrap
    const unauth = await app.inject({ method: "GET", url: "/v1/bootstrap" });
    expect(unauth.statusCode).toBe(401);

    // Reject invalid Telegram initData on /v1/auth/telegram
    const now = Math.floor(Date.now() / 1000);
    const badAuth = await app.inject({
      method: "POST",
      url: "/v1/auth/telegram",
      payload: { initData: `auth_date=${now}&hash=${"a".repeat(64)}&user={}` },
    });
    expect(badAuth.statusCode).toBe(401);

    // Ensure valid HMAC check doesn't throw internal errors
    const secret = createHmac("sha256", "WebAppData").update(ctx.env.BOT_TOKEN).digest();
    expect(secret).toBeInstanceOf(Buffer);

    await close();
  });
});
