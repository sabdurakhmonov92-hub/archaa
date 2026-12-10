import { describe, it, expect, vi } from "vitest";
import { getEnv } from "@sa/config";
import type { CoreContext } from "@sa/core";
import { buildAdminApp } from "./server.js";
import { generateTotpCode, verifyTotpCode } from "./totp.js";

describe("apps/admin security & dual-control", () => {
  it("verifies RFC 6238 TOTP codes", () => {
    const secret = "JBSWY3DPEHPK3PXP";
    const now = 1767225600000;
    const code = generateTotpCode(secret, now);
    expect(verifyTotpCode(secret, code, now)).toBe(true);
    expect(verifyTotpCode(secret, "000000", now)).toBe(false);
  });

  it("enforces Basic Auth and dual-control on vault reveal", async () => {
    const env = getEnv({
      NODE_ENV: "test",
      ADMIN_BASIC_USER: "mod1",
      ADMIN_BASIC_PASS: "secret-pass",
    });
    const ctx = {
      env,
      logger: { info: vi.fn(), warn: vi.fn(), error: vi.fn() } as unknown as CoreContext["logger"],
      db: {
        global: { query: vi.fn(async () => ({ rows: [] })) },
        router: { getAllPools: () => [] },
      } as unknown as CoreContext["db"],
      redis: {
        cache: { get: vi.fn(async () => null), set: vi.fn(async () => "OK"), del: vi.fn(async () => 1) },
      } as unknown as CoreContext["redis"],
      vault: {
        resolveSenderId: vi.fn(async () => "55555"),
      } as unknown as CoreContext["vault"],
    } as unknown as CoreContext;

    const { app, close } = buildAdminApp({ ctx, env });

    const unauth = await app.inject({ method: "GET", url: "/api/flags" });
    expect(unauth.statusCode).toBe(401);

    const basic = Buffer.from("mod1:secret-pass").toString("base64");

    // Reject same-actor dual-control attempt
    const sameActor = await app.inject({
      method: "POST",
      url: "/api/vault/reveal",
      headers: { authorization: `Basic ${basic}` },
      payload: {
        capsuleId: "9001",
        secondApproverId: "mod1",
        reason: "Abuse investigation case #12",
      },
    });
    expect(sameActor.statusCode).toBe(403);

    // Allow distinct secondApproverId
    const okReveal = await app.inject({
      method: "POST",
      url: "/api/vault/reveal",
      headers: { authorization: `Basic ${basic}` },
      payload: {
        capsuleId: "9001",
        secondApproverId: "mod2",
        reason: "Abuse investigation case #12",
      },
    });
    expect(okReveal.statusCode).toBe(200);
    expect(okReveal.json().senderId).toBe("55555");

    await close();
  });
});
