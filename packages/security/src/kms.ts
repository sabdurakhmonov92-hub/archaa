import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

export interface EncryptedEnvelope {
  ciphertext: string; // base64(iv + tag + enc)
  wrappedKey: string; // base64(iv + tag + wrappedDek)
}

function normalizeKey(secret: string): Buffer {
  return createHash("sha256").update(secret, "utf8").digest();
}

function aesGcmEncrypt(plaintext: Buffer, key: Buffer): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, enc]).toString("base64");
}

function aesGcmDecrypt(encoded: string, key: Buffer): Buffer {
  const raw = Buffer.from(encoded, "base64");
  const iv = raw.subarray(0, 12);
  const tag = raw.subarray(12, 28);
  const enc = raw.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(enc), decipher.final()]);
}

export function deriveMidnightCrk(masterSecret: string, campaignId: number): string {
  return createHash("sha256")
    .update(`crk:${campaignId}:${masterSecret}`)
    .digest("hex");
}

/**
 * Envelope encryption using the raw 32-byte Campaign Release Key (CRK hex)
 * as the KEK, allowing identical AES-256-GCM decryption in both Node.js
 * and browser WebCrypto (`crypto.subtle`) at midnight release.
 */
export function encryptCapsuleWithCrk(plaintext: string, crkHex: string): EncryptedEnvelope {
  const kek = Buffer.from(crkHex, "hex");
  if (kek.length !== 32) {
    throw new Error("CRK must be 64 hex chars (32 bytes)");
  }
  const dek = randomBytes(32);
  const ciphertext = aesGcmEncrypt(Buffer.from(plaintext, "utf8"), dek);
  const wrappedKey = aesGcmEncrypt(dek, kek);
  return { ciphertext, wrappedKey };
}

export function decryptCapsuleWithCrk(envelope: EncryptedEnvelope, crkHex: string): string {
  const kek = Buffer.from(crkHex, "hex");
  if (kek.length !== 32) {
    throw new Error("CRK must be 64 hex chars (32 bytes)");
  }
  const dek = aesGcmDecrypt(envelope.wrappedKey, kek);
  const plaintext = aesGcmDecrypt(envelope.ciphertext, dek);
  return plaintext.toString("utf8");
}

export function encryptCapsuleText(plaintext: string, masterSecret: string): EncryptedEnvelope {
  const dek = randomBytes(32);
  const kek = normalizeKey(masterSecret);
  const ciphertext = aesGcmEncrypt(Buffer.from(plaintext, "utf8"), dek);
  const wrappedKey = aesGcmEncrypt(dek, kek);
  return { ciphertext, wrappedKey };
}

export function decryptCapsuleText(envelope: EncryptedEnvelope, masterSecret: string): string {
  const kek = normalizeKey(masterSecret);
  const dek = aesGcmDecrypt(envelope.wrappedKey, kek);
  const plaintext = aesGcmDecrypt(envelope.ciphertext, dek);
  return plaintext.toString("utf8");
}
