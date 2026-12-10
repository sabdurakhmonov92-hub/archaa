import type { Pool } from "pg";
import type { CampaignPhase, DegradationLevel } from "@sa/contracts";

export interface CampaignRow {
  campaign_id: number;
  name: string;
  phase: CampaignPhase;
  opens_at: Date;
  year_summary_at: Date;
}

export interface FeatureFlagRow {
  flag_key: string;
  enabled: boolean;
  rollout_pct: number;
  degradation_level: DegradationLevel;
}

export async function getCampaignRow(globalPool: Pool, campaignId: number): Promise<CampaignRow | null> {
  const res = await globalPool.query<CampaignRow>(
    `SELECT campaign_id, name, phase, opens_at, year_summary_at
     FROM campaigns
     WHERE campaign_id = $1`,
    [campaignId],
  );
  return res.rows[0] ?? null;
}

export async function upsertCampaignPhase(
  globalPool: Pool,
  campaignId: number,
  phase: CampaignPhase,
): Promise<void> {
  await globalPool.query(
    `UPDATE campaigns SET phase = $2 WHERE campaign_id = $1`,
    [campaignId, phase],
  );
}

export async function listFeatureFlags(globalPool: Pool): Promise<FeatureFlagRow[]> {
  const res = await globalPool.query<FeatureFlagRow>(
    `SELECT flag_key, enabled, rollout_pct, degradation_level FROM feature_flags`,
  );
  return res.rows;
}

export async function saveFeatureFlag(
  globalPool: Pool,
  flagKey: string,
  enabled: boolean,
  rolloutPct: number,
  degradationLevel: DegradationLevel,
): Promise<void> {
  await globalPool.query(
    `INSERT INTO feature_flags (flag_key, enabled, rollout_pct, degradation_level, updated_at)
     VALUES ($1, $2, $3, $4, NOW())
     ON CONFLICT (flag_key) DO UPDATE SET
       enabled = EXCLUDED.enabled,
       rollout_pct = EXCLUDED.rollout_pct,
       degradation_level = EXCLUDED.degradation_level,
       updated_at = NOW()`,
    [flagKey, enabled, rolloutPct, degradationLevel],
  );
}
