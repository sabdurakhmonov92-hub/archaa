export const SHARD_SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  user_id BIGINT PRIMARY KEY,
  tg_id BIGINT NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  username VARCHAR(64),
  lang VARCHAR(4) NOT NULL DEFAULT 'uz',
  region VARCHAR(64),
  active_tree VARCHAR(64) NOT NULL DEFAULT 'classic',
  is_premium BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quizzes (
  quiz_id BIGINT PRIMARY KEY,
  owner_id BIGINT NOT NULL,
  campaign_id INT NOT NULL,
  question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  answers JSONB NOT NULL,
  self_word INT NOT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_quizzes_campaign_owner ON quizzes (campaign_id, owner_id);

CREATE TABLE IF NOT EXISTS guesses (
  guess_id BIGINT PRIMARY KEY,
  quiz_id BIGINT NOT NULL,
  owner_id BIGINT NOT NULL,
  guesser_id BIGINT NOT NULL,
  guesser_name VARCHAR(120) NOT NULL,
  guesser_username VARCHAR(64),
  answers JSONB NOT NULL,
  score INT NOT NULL,
  max_score INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (quiz_id, guesser_id)
);
CREATE INDEX IF NOT EXISTS idx_guesses_owner ON guesses (owner_id, created_at DESC);

CREATE TABLE IF NOT EXISTS word_votes (
  vote_id BIGINT PRIMARY KEY,
  quiz_id BIGINT NOT NULL,
  owner_id BIGINT NOT NULL,
  voter_id BIGINT NOT NULL,
  word_id INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (quiz_id, voter_id)
);
CREATE INDEX IF NOT EXISTS idx_word_votes_owner ON word_votes (owner_id);

CREATE TABLE IF NOT EXISTS circle_state (
  owner_id BIGINT PRIMARY KEY,
  campaign_id INT NOT NULL,
  stage INT NOT NULL DEFAULT 0,
  friends_count INT NOT NULL DEFAULT 0,
  direct_friends_count INT NOT NULL DEFAULT 0,
  network_friends_count INT NOT NULL DEFAULT 0,
  arch_type VARCHAR(64) NOT NULL DEFAULT 'classic',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS capsules (
  capsule_id BIGINT PRIMARY KEY,
  recipient_id BIGINT NOT NULL,
  campaign_id INT NOT NULL DEFAULT 2027,
  ciphertext TEXT NOT NULL,
  wrapped_key TEXT NOT NULL,
  hint_type VARCHAR(16) NOT NULL DEFAULT 'anonymous',
  hint_text VARCHAR(160),
  sender_display VARCHAR(120),
  deliver_at TIMESTAMPTZ NOT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'moderation',
  guess_attempts_left INT NOT NULL DEFAULT 2,
  guessed_correctly BOOLEAN NOT NULL DEFAULT FALSE,
  reply_text TEXT,
  is_self_note BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_capsules_recipient_deliver ON capsules (recipient_id, deliver_at);

CREATE TABLE IF NOT EXISTS capsule_hints (
  hint_id BIGINT PRIMARY KEY,
  capsule_id BIGINT NOT NULL,
  recipient_id BIGINT NOT NULL,
  kind VARCHAR(32) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_capsule_hints_recipient ON capsule_hints (recipient_id);

CREATE TABLE IF NOT EXISTS referrals (
  ref_id BIGINT PRIMARY KEY,
  inviter_id BIGINT NOT NULL,
  parent_inviter_id BIGINT,
  invitee_id BIGINT NOT NULL UNIQUE,
  counted BOOLEAN NOT NULL DEFAULT TRUE,
  depth INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_referrals_inviter ON referrals (inviter_id);
CREATE INDEX IF NOT EXISTS idx_referrals_parent ON referrals (parent_inviter_id);

CREATE TABLE IF NOT EXISTS purchases (
  purchase_id BIGINT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  telegram_charge_id VARCHAR(128) NOT NULL UNIQUE,
  sku VARCHAR(64) NOT NULL,
  stars INT NOT NULL,
  status VARCHAR(16) NOT NULL DEFAULT 'completed',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS entitlements (
  user_id BIGINT NOT NULL,
  sku VARCHAR(64) NOT NULL,
  valid_until TIMESTAMPTZ,
  source VARCHAR(32) NOT NULL DEFAULT 'stars',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, sku)
);

CREATE TABLE IF NOT EXISTS notification_log (
  id BIGINT PRIMARY KEY,
  user_id BIGINT NOT NULL,
  kind VARCHAR(32) NOT NULL,
  priority VARCHAR(4) NOT NULL,
  sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_notif_log_user_sent ON notification_log (user_id, sent_at DESC);

CREATE TABLE IF NOT EXISTS greeting_history (
  greeting_id BIGINT PRIMARY KEY,
  sender_id BIGINT NOT NULL,
  template_slug VARCHAR(64) NOT NULL,
  recipient_name VARCHAR(64) NOT NULL,
  role VARCHAR(32) NOT NULL,
  cache_key VARCHAR(64) NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_greeting_history_sender ON greeting_history (sender_id, created_at DESC);

CREATE TABLE IF NOT EXISTS pair_results (
  pair_id BIGINT PRIMARY KEY,
  user_a BIGINT NOT NULL,
  user_b BIGINT NOT NULL,
  compatibility_percent INT NOT NULL,
  matched_count INT NOT NULL,
  total_compared INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_a, user_b)
);

CREATE TABLE IF NOT EXISTS teams (
  team_id BIGINT PRIMARY KEY,
  kind VARCHAR(32) NOT NULL,
  name VARCHAR(120) NOT NULL,
  region VARCHAR(64),
  score BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_teams_kind_region ON teams (kind, region);

CREATE TABLE IF NOT EXISTS team_members (
  team_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (team_id, user_id)
);

CREATE TABLE IF NOT EXISTS chat_groups (
  chat_id VARCHAR(64) PRIMARY KEY,
  chat_type VARCHAR(24) NOT NULL,
  title VARCHAR(160) NOT NULL,
  settings JSONB NOT NULL DEFAULT '{"enabled":true,"dailyDigest":true}'::jsonb,
  score BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS santa_groups (
  group_id BIGINT PRIMARY KEY,
  organizer_id BIGINT NOT NULL,
  title VARCHAR(100) NOT NULL,
  invite_code VARCHAR(32) NOT NULL UNIQUE,
  budget_hint VARCHAR(80),
  status VARCHAR(16) NOT NULL DEFAULT 'open',
  reveal_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS santa_members (
  group_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  name VARCHAR(120) NOT NULL,
  username VARCHAR(64),
  exclusions JSONB NOT NULL DEFAULT '[]'::jsonb,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (group_id, user_id)
);

CREATE TABLE IF NOT EXISTS santa_draws (
  group_id BIGINT NOT NULL,
  giver_id BIGINT NOT NULL,
  recipient_id BIGINT NOT NULL,
  giver_name VARCHAR(120) NOT NULL,
  recipient_name VARCHAR(120) NOT NULL,
  PRIMARY KEY (group_id, giver_id)
);

CREATE TABLE IF NOT EXISTS santa_qa (
  qa_id BIGINT PRIMARY KEY,
  group_id BIGINT NOT NULL,
  sender_id BIGINT NOT NULL,
  target_role VARCHAR(16) NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reports (
  report_id BIGINT PRIMARY KEY,
  reporter_id BIGINT NOT NULL,
  target_type VARCHAR(32) NOT NULL,
  target_id BIGINT NOT NULL,
  reason VARCHAR(32) NOT NULL,
  comment TEXT,
  status VARCHAR(16) NOT NULL DEFAULT 'open',
  resolved_by VARCHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports (status, created_at ASC);

CREATE TABLE IF NOT EXISTS blocks (
  blocker_id BIGINT NOT NULL,
  blocked_id BIGINT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (blocker_id, blocked_id)
);

CREATE TABLE IF NOT EXISTS outbox (
  event_id UUID PRIMARY KEY,
  topic VARCHAR(64) NOT NULL,
  partition_key VARCHAR(64) NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  published_at TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_outbox_unpublished ON outbox (created_at ASC) WHERE published_at IS NULL;

CREATE TABLE IF NOT EXISTS processed_events (
  event_id UUID PRIMARY KEY,
  consumer_group VARCHAR(64) NOT NULL,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;
