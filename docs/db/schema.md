# Sirli Archa Database Architecture

## 1. 1,024-Shard Snowflake ID Layout

Every primary entity ID (`user_id`, `quiz_id`, `guess_id`, `capsule_id`, `group_id`, `purchase_id`) is a 64-bit integer serialized as a decimal string over JSON:

- `[1 bit unused]`
- `[41 bits timestamp ms since 2026-01-01T00:00:00Z]`
- `[10 bits logical shard ID: 0..1023]`
- `[12 bits sequence: 0..4095]`

Shard routing extracts bits `[12..21]` in O(1) without database lookups (`extractShardId(id)`). Child entities are co-located on the owner/recipient's logical shard (`nextIdCoLocated(ownerId)`).

## 2. Database Planes

1. **Global Plane (`DATABASE_URL_GLOBAL`)**:
   - `campaigns`, `feature_flags`, `questions`, `words`, `wishes`, `greeting_templates`, `tree_types`
   - `global_teams` (Regions, Universities, Offices)
   - `user_directory` (`tg_id <-> user_id` O(1) lookup)
   - `link_tokens`, `santa_directory`
   - `admin_users`, `audit_log`, `shard_map`
2. **Sharded Plane (`DATABASE_URL_SHARD_0..N`)**:
   - `users`, `quizzes`, `guesses`, `word_votes`, `circle_state`
   - `capsules`, `capsule_hints`, `referrals`
   - `purchases`, `entitlements`, `notification_log`, `greeting_history`
   - `pair_results`, `teams`, `team_members`, `chat_groups`
   - `santa_groups`, `santa_members`, `santa_draws`, `santa_qa`
   - `reports`, `blocks`, `outbox`, `processed_events`
3. **Isolated Identity Vault (`DATABASE_URL_VAULT`)**:
   - `identity_vault (capsule_id BIGINT PRIMARY KEY, encrypted_sender_id TEXT NOT NULL, created_at TIMESTAMPTZ)`
   - Zero foreign keys to main shards. Encrypted at rest with `VAULT_MASTER_KEY` (AES-256-GCM).
   - Moderator reveal requires dual-control (`primaryActorId !== secondApproverId`) + 2FA TOTP in production + immutable `audit_log` entry.
