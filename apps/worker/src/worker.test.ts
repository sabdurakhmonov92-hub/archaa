import { describe, it, expect, vi } from "vitest";
import { getEnv } from "@sa/config";
import type { CoreContext } from "@sa/core";
import { processDomainEvent } from "./server.js";

describe("apps/worker event processor", () => {
  it("claims idempotency and ignores duplicate event deliveries", async () => {
    const seen = new Set<string>();
    const ctx = {
      env: getEnv({ NODE_ENV: "test" }),
      logger: { debug: vi.fn(), warn: vi.fn(), error: vi.fn(), info: vi.fn() } as unknown as CoreContext["logger"],
      db: {
        router: {
          getPoolForId: () => ({
            query: vi.fn(async () => ({ rowCount: 1, rows: [] })),
          }),
        },
      } as unknown as CoreContext["db"],
      redis: {
        state: {
          set: vi.fn(async (key: string) => {
            if (seen.has(key)) return null;
            seen.add(key);
            return "OK";
          }),
        },
        cache: { del: vi.fn(async () => 1) },
      } as unknown as CoreContext["redis"],
    } as unknown as CoreContext;

    const envelope = {
      event_id: "550e8400-e29b-41d4-a716-446655440000",
      type: "UserSeen" as const,
      campaign_id: 2027,
      actor_id: "1001",
      occurred_at: new Date().toISOString(),
      schema_version: 1,
      payload: {},
    };

    await processDomainEvent(ctx, envelope);
    await processDomainEvent(ctx, envelope);
    expect(ctx.logger.debug).toHaveBeenCalledTimes(1);
  });
});
