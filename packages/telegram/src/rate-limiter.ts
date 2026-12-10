/**
 * Token-bucket rate limiter for Telegram Bot API:
 * - Global: 30 msg/s (free) or 1000 msg/s (paid)
 * - Per-chat: 1 msg/s
 * - Group chat: 20 msg/min
 */
export class TokenBucketLimiter {
  private globalTokens: number;
  private readonly globalMax: number;
  private readonly globalRatePerSec: number;
  private lastRefillMs: number;
  private readonly perChatLastMs = new Map<number, number>();

  constructor(mode: "free" | "paid" = "free") {
    this.globalRatePerSec = mode === "paid" ? 1000 : 30;
    this.globalMax = this.globalRatePerSec;
    this.globalTokens = this.globalMax;
    this.lastRefillMs = Date.now();
  }

  private refill(): void {
    const now = Date.now();
    const elapsedSec = (now - this.lastRefillMs) / 1000;
    if (elapsedSec > 0) {
      this.globalTokens = Math.min(
        this.globalMax,
        this.globalTokens + elapsedSec * this.globalRatePerSec,
      );
      this.lastRefillMs = now;
    }
  }

  async waitForSlot(chatId: number): Promise<void> {
    let acquired = false;
    while (!acquired) {
      this.refill();
      const now = Date.now();
      const lastChat = this.perChatLastMs.get(chatId) ?? 0;
      const minInterval = chatId < 0 ? 3000 : 1000; // Group: 20/min (3s), Private: 1/s
      const chatReadyIn = Math.max(0, lastChat + minInterval - now);

      if (this.globalTokens >= 1 && chatReadyIn === 0) {
        this.globalTokens -= 1;
        this.perChatLastMs.set(chatId, now);
        if (this.perChatLastMs.size > 10_000) {
          const cutoff = now - 60_000;
          for (const [id, ts] of this.perChatLastMs) {
            if (ts < cutoff) this.perChatLastMs.delete(id);
            if (this.perChatLastMs.size <= 5_000) break;
          }
        }
        acquired = true;
        return;
      }

      const waitMs = Math.max(chatReadyIn, Math.ceil(1000 / this.globalRatePerSec));
      await new Promise((r) => setTimeout(r, Math.min(waitMs, 500)));
    }
  }
}
