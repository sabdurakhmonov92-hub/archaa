# Operational Runbook: L0–L3 Degradation & Dec 31 Midnight Ops

## 1. L0–L3 Degradation Ladder

| Level | Trigger Threshold | Behavior |
|-------|-------------------|----------|
| **L0** | Normal (`p95 < 1000ms`, `err < 2%`, `dbLoad <= 70%`) | All features active |
| **L1** | `p95 > 1000ms` or `err > 2%` | Extended cache TTLs, relaxed analytics |
| **L2** | `p95 > 2000ms`, `p1Lag > 120s`, or `dbLoad > 70%` | Greeting card rendering & Group trees paused |
| **L3** | `dbLoad > 90%`, `p1Lag > 300s`, or `err > 10%` | Teams, Santa, Pair, Shop, Greetings paused; Core Quiz & Letters preserved |

Toggle manually in `apps/admin` (`POST /api/flags`) or automatically via `evaluateDegradationLevel()`.

## 2. Campaign Midnight Timeline (Asia/Tashkent, UTC+5)

- **Dec 20, 2026 00:00**: Campaign Open (`open`)
- **Dec 28, 2026 00:00**: Year-in-Review (`GET /v1/year/summary`) unlocks
- **Dec 29–31, 2026**: Preload Window (`GET /v1/letters/preload`) caches encrypted capsules on client devices
- **Dec 31, 2026 23:00**: Midnight Freeze (`pre_midnight`) — new `POST /v1/letters` return `423 LOCKED_UNTIL_MIDNIGHT`
- **Jan 1, 2027 00:00**: `apps/scheduler` publishes `manifest-2027.json` (with `crkHex` & `revokedCapsuleIds`) to S3/CDN & Redis, transitions phase to `midnight_unlock`, and clients decrypt locally via WebCrypto.

## 3. Emergency Procedures

- **Telegram 429 Flood Control**: `apps/sender` automatically respects `retry_after` and drops P3 before P2; switch `SENDER_MODE=paid` if paid Broadcast tier is active.
- **Abusive Capsule Revocation**: Resolve report in `apps/admin` (`decision: "block"`), which updates `capsules.status = 'blocked'` and appends `capsule_id` to `revokedCapsuleIds` in `manifest-2027.json`.
