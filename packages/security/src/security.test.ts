import { describe, it, expect } from "vitest";
import { createHmac } from "node:crypto";
import {
  verifyTelegramInitData,
  signSessionToken,
  verifySessionToken,
  encryptCapsuleText,
  decryptCapsuleText,
  deriveMidnightCrk,
  encryptCapsuleWithCrk,
  decryptCapsuleWithCrk,
} from "./index.js";

describe("security primitives", () => {
  const botToken = "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11";

  it("verifies valid Telegram initData and rejects tampered data", () => {
    const now = Math.floor(Date.now() / 1000);
    const userJson = JSON.stringify({ id: 777123, first_name: "Aziza", username: "aziza_uz" });
    const pairs = [
      `auth_date=${now}`,
      `query_id=AAHdF6IQAAAAAN0XohDhrOrc`,
      `user=${userJson}`,
    ].sort();
    const secret = createHmac("sha256", "WebAppData").update(botToken).digest();
    const hash = createHmac("sha256", secret).update(pairs.join("\n")).digest("hex");
    const raw = `${pairs.join("&")}&hash=${hash}`;

    const verified = verifyTelegramInitData(raw, botToken, 300, now);
    expect(verified.user.id).toBe(777123);
    expect(verified.user.first_name).toBe("Aziza");

    expect(() => verifyTelegramInitData(raw.replace("Aziza", "Malika"), botToken, 300, now)).toThrow();
  });

  it("signs and verifies short-lived JWT session", () => {
    const secret = "super-secret-jwt-key-32-bytes-min";
    const token = signSessionToken({ uid: "123456", tgId: 777, lang: "uz" }, secret, 900);
    const claims = verifySessionToken(token, secret);
    expect(claims.uid).toBe("123456");
    expect(claims.tgId).toBe(777);
    expect(claims.lang).toBe("uz");
  });

  it("encrypts and decrypts capsule text via envelope encryption", () => {
    const master = "crk-master-secret-for-test-only";
    const msg = "Yangi yiling bilan, Aziza! 🎄";
    const env = encryptCapsuleText(msg, master);
    expect(env.ciphertext).not.toContain("Aziza");
    expect(decryptCapsuleText(env, master)).toBe(msg);
  });

  it("encrypts with CRK and decrypts identically via WebCrypto subtle API", async () => {
    const crkHex = deriveMidnightCrk("crk-master-secret", 2027);
    const msg = "Yangi yil muborak! 2027 🎄✨";
    const env = encryptCapsuleWithCrk(msg, crkHex);
    expect(decryptCapsuleWithCrk(env, crkHex)).toBe(msg);

    // WebCrypto AES-GCM decryption (mirrors apps/miniapp/src/lib/midnightCrypto.ts)
    const hexToBytes = (hex: string) =>
      new Uint8Array(hex.match(/.{2}/g)!.map((b) => parseInt(b, 16)));
    const b64ToBytes = (b64: string) => new Uint8Array(Buffer.from(b64, "base64"));
    const splitGcm = (bytes: Uint8Array) => ({
      iv: bytes.slice(0, 12),
      data: new Uint8Array([...bytes.slice(28), ...bytes.slice(12, 28)]), // ciphertext || tag
    });

    const kek = await globalThis.crypto.subtle.importKey(
      "raw",
      hexToBytes(crkHex),
      { name: "AES-GCM" },
      false,
      ["decrypt"],
    );
    const wrapped = splitGcm(b64ToBytes(env.wrappedKey));
    const dekRaw = await globalThis.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: wrapped.iv },
      kek,
      wrapped.data,
    );
    const dek = await globalThis.crypto.subtle.importKey(
      "raw",
      dekRaw,
      { name: "AES-GCM" },
      false,
      ["decrypt"],
    );
    const body = splitGcm(b64ToBytes(env.ciphertext));
    const plainBuf = await globalThis.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: body.iv },
      dek,
      body.data,
    );
    expect(new TextDecoder().decode(plainBuf)).toBe(msg);
  });
});
