import { describe, it, expect } from "vitest";
import { createCipheriv, createHash, randomBytes } from "node:crypto";
import { decryptCapsuleWithManifest } from "./midnightCrypto.js";

function encryptNode(plaintext: string, crkHex: string) {
  const dek = randomBytes(32);
  const kek = Buffer.from(crkHex, "hex");
  const encAes = (buf: Buffer, k: Buffer) => {
    const iv = randomBytes(12);
    const c = createCipheriv("aes-256-gcm", k, iv);
    const out = Buffer.concat([c.update(buf), c.final()]);
    return Buffer.concat([iv, c.getAuthTag(), out]).toString("base64");
  };
  return {
    ciphertext: encAes(Buffer.from(plaintext, "utf8"), dek),
    wrappedKey: encAes(dek, kek),
  };
}

describe("apps/miniapp client-side midnight cryptography", () => {
  it("decrypts sealed capsule locally with CDN CRK manifest and honors revocations", async () => {
    const crkHex = createHash("sha256").update("crk:2027:demo").digest("hex");
    const env = encryptNode("Yangi yiling bilan, Aziza! 🎄", crkHex);

    const text = await decryptCapsuleWithManifest(
      { capsuleId: "101", ...env },
      { campaignId: 2027, crkHex, releasedAt: new Date().toISOString(), revokedCapsuleIds: [] },
    );
    expect(text).toBe("Yangi yiling bilan, Aziza! 🎄");

    const revoked = await decryptCapsuleWithManifest(
      { capsuleId: "101", ...env },
      { campaignId: 2027, crkHex, releasedAt: new Date().toISOString(), revokedCapsuleIds: ["101"] },
    );
    expect(revoked).toBeNull();
  });
});
