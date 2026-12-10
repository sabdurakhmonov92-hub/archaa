import { describe, it, expect, vi } from "vitest";
import { getEnv } from "@sa/config";
import type { CoreContext } from "@sa/core";
import { publishMidnightManifest } from "./server.js";

describe("apps/scheduler midnight manifest", () => {
  it("generates CRK manifest with revoked capsule list and caches it", async () => {
    const setMock = vi.fn(async () => "OK");
    const ctx = {
      env: getEnv({ NODE_ENV: "test", CRK_MASTER_SECRET: "test-crk-secret-32-chars-minimum" }),
      logger: { warn: vi.fn(), info: vi.fn(), error: vi.fn() } as unknown as CoreContext["logger"],
      db: {
        router: {
          getAllPools: () => [
            {
              query: vi.fn(async () => ({ rows: [{ capsule_id: "9001" }] })),
            },
          ],
        },
      } as unknown as CoreContext["db"],
      redis: {
        cache: { set: setMock },
      } as unknown as CoreContext["redis"],
    } as unknown as CoreContext;

    const manifest = await publishMidnightManifest(ctx, 2027);
    expect(manifest.campaignId).toBe(2027);
    expect(manifest.crkHex).toHaveLength(64);
    expect(manifest.revokedCapsuleIds).toEqual(["9001"]);
    expect(setMock).toHaveBeenCalledTimes(1);
  });
});
