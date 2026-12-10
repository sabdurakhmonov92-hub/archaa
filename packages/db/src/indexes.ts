/**
 * Canonical index registry for PostgreSQL 16 (Phase B).
 * Every index listed here corresponds directly to production query paths
 * verified against EXPLAIN plans without cross-shard joins.
 */
export const CANONICAL_INDEXES = [
  "idx_wishes_role_lang ON wishes (role, lang)",
  "idx_audit_log_created ON audit_log (created_at DESC)",
  "idx_quizzes_campaign_owner ON quizzes (campaign_id, owner_id)",
  "idx_guesses_owner ON guesses (owner_id, created_at DESC)",
  "idx_word_votes_owner ON word_votes (owner_id)",
  "idx_capsules_recipient_deliver ON capsules (recipient_id, deliver_at)",
  "idx_capsule_hints_recipient ON capsule_hints (recipient_id)",
  "idx_referrals_inviter ON referrals (inviter_id)",
  "idx_referrals_parent ON referrals (parent_inviter_id)",
  "idx_notif_log_user_sent ON notification_log (user_id, sent_at DESC)",
  "idx_greeting_history_sender ON greeting_history (sender_id, created_at DESC)",
  "idx_teams_kind_region ON teams (kind, region)",
  "idx_reports_status ON reports (status, created_at ASC)",
  "idx_outbox_unpublished ON outbox (created_at ASC) WHERE published_at IS NULL",
] as const;
