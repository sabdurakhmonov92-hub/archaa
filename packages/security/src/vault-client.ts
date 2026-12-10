import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import type { Pool } from "pg";

/**
 * Isolated identity_vault client.
 * Maps capsule_id -> sender_id encrypted at rest.
 * Only moderation/guess-who verification flows may read from this vault,
 * and moderation reveals MUST write to audit_log.
 */
export class IdentityVaultClient {
  private readonly pool: Pool;
  private readonly key: Buffer;

  constructor(pool: Pool, masterKeyHex: string) {
    this.pool = pool;
    this.key = Buffer.from(masterKeyHex, "hex");
    if (this.key.length !== 32) {
      throw new Error("VAULT_MASTER_KEY must be 64 hex chars (32 bytes)");
    }
  }

  private encryptSenderId(senderId: string): string {
    const iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", this.key, iv);
    const enc = Buffer.concat([cipher.update(senderId, "utf8"), cipher.final()]);
    const tag = cipher.getAuthTag();
    return Buffer.concat([iv, tag, enc]).toString("base64");
  }

  private decryptSenderId(payload: string): string {
    const raw = Buffer.from(payload, "base64");
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const enc = raw.subarray(28);
    const decipher = createDecipheriv("aes-256-gcm", this.key, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
  }

  async storeMapping(capsuleId: string, senderId: string): Promise<void> {
    const encrypted = this.encryptSenderId(senderId);
    await this.pool.query(
      `INSERT INTO identity_vault (capsule_id, encrypted_sender_id, created_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (capsule_id) DO NOTHING`,
      [capsuleId, encrypted],
    );
  }

  async resolveSenderId(capsuleId: string): Promise<string | null> {
    const res = await this.pool.query<{ encrypted_sender_id: string }>(
      `SELECT encrypted_sender_id FROM identity_vault WHERE capsule_id = $1`,
      [capsuleId],
    );
    const row = res.rows[0];
    if (!row) return null;
    return this.decryptSenderId(row.encrypted_sender_id);
  }
}
