export const GLOBAL_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS migration_log (
  id SERIAL PRIMARY KEY,
  name VARCHAR(128) NOT NULL UNIQUE,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS campaigns (
  campaign_id INT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phase VARCHAR(32) NOT NULL DEFAULT 'open',
  opens_at TIMESTAMPTZ NOT NULL,
  year_summary_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS feature_flags (
  flag_key VARCHAR(64) PRIMARY KEY,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  rollout_pct INT NOT NULL DEFAULT 100,
  degradation_level VARCHAR(4) NOT NULL DEFAULT 'L0',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS questions (
  question_id INT PRIMARY KEY,
  category VARCHAR(64) NOT NULL,
  difficulty VARCHAR(16) NOT NULL,
  text_uz TEXT NOT NULL,
  text_ru TEXT NOT NULL,
  options_uz JSONB NOT NULL,
  options_ru JSONB NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS words (
  word_id INT PRIMARY KEY,
  label_uz VARCHAR(64) NOT NULL,
  label_ru VARCHAR(64) NOT NULL,
  tone VARCHAR(32) NOT NULL DEFAULT 'positive'
);

CREATE TABLE IF NOT EXISTS wishes (
  wish_id INT PRIMARY KEY,
  role VARCHAR(32) NOT NULL,
  lang VARCHAR(4) NOT NULL,
  text TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_wishes_role_lang ON wishes (role, lang);

CREATE TABLE IF NOT EXISTS greeting_templates (
  slug VARCHAR(64) PRIMARY KEY,
  title_uz VARCHAR(120) NOT NULL,
  title_ru VARCHAR(120) NOT NULL,
  style_label VARCHAR(64) NOT NULL,
  accent_color VARCHAR(16) NOT NULL,
  bg_gradient VARCHAR(120) NOT NULL,
  is_premium BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS tree_types (
  slug VARCHAR(64) PRIMARY KEY,
  name_uz VARCHAR(80) NOT NULL,
  name_ru VARCHAR(80) NOT NULL,
  subtitle_uz VARCHAR(120) NOT NULL,
  subtitle_ru VARCHAR(120) NOT NULL,
  price_stars INT NOT NULL DEFAULT 0,
  is_free BOOLEAN NOT NULL DEFAULT TRUE,
  accent_color VARCHAR(16) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS admin_users (
  admin_id VARCHAR(64) PRIMARY KEY,
  username VARCHAR(64) NOT NULL UNIQUE,
  role VARCHAR(32) NOT NULL DEFAULT 'moderator',
  totp_secret VARCHAR(128),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_log (
  id BIGSERIAL PRIMARY KEY,
  actor_id VARCHAR(64) NOT NULL,
  action VARCHAR(64) NOT NULL,
  target_type VARCHAR(32) NOT NULL,
  target_id VARCHAR(64) NOT NULL,
  reason TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_audit_log_created ON audit_log (created_at DESC);

CREATE TABLE IF NOT EXISTS shard_map (
  cluster_id INT PRIMARY KEY,
  start_shard INT NOT NULL,
  end_shard INT NOT NULL,
  version INT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_directory (
  tg_id BIGINT PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  username VARCHAR(64),
  lang VARCHAR(4) NOT NULL DEFAULT 'uz',
  region VARCHAR(64),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_user_dir_user_id ON user_directory (user_id);

CREATE TABLE IF NOT EXISTS link_tokens (
  token VARCHAR(64) PRIMARY KEY,
  kind VARCHAR(24) NOT NULL,
  target_id VARCHAR(64) NOT NULL,
  owner_id BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS santa_directory (
  invite_code VARCHAR(32) PRIMARY KEY,
  group_id BIGINT NOT NULL UNIQUE,
  organizer_id BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS global_teams (
  team_id BIGINT PRIMARY KEY,
  kind VARCHAR(32) NOT NULL,
  name VARCHAR(120) NOT NULL,
  region VARCHAR(64),
  score BIGINT NOT NULL DEFAULT 0,
  members_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_global_teams_kind_score ON global_teams (kind, score DESC);
`;

export const VAULT_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS identity_vault (
  capsule_id BIGINT PRIMARY KEY,
  encrypted_sender_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;
