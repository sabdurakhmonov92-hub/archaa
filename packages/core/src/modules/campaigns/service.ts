import {
  computeCampaignPhase,
  getActiveCampaign,
  getEffectiveFlagsForLevel,
  getFeatureFlags,
  setFeatureFlags,
} from "@sa/config";
import { getOrSetHotJson, invalidateLocalHotKey, RedisKeys } from "@sa/cache";
import type { CampaignPhase, DegradationLevel } from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCampaignRow, listFeatureFlags, saveFeatureFlag, upsertCampaignPhase } from "./repo.js";
import type { CampaignState, FeatureFlagsState } from "./types.js";

export async function getCurrentCampaignState(ctx: CoreContext): Promise<CampaignState> {
  const schedule = getActiveCampaign();
  const key = RedisKeys.campaignPhase(schedule.id);

  return getOrSetHotJson<CampaignState>(
    ctx.redis.cache,
    key,
    30,
    async () => {
      const row = await getCampaignRow(ctx.db.global, schedule.id);
      const computedPhase = computeCampaignPhase(new Date(), schedule);
      const phase: CampaignPhase = row?.phase ?? computedPhase;
      return {
        campaignId: schedule.id,
        name: row?.name ?? schedule.name,
        phase,
        opensAt: (row?.opens_at ?? schedule.opensAt).toISOString(),
        yearSummaryAt: (row?.year_summary_at ?? schedule.yearSummaryAt).toISOString(),
        preloadAt: schedule.preloadAt.toISOString(),
        preMidnightAt: schedule.preMidnightAt.toISOString(),
      };
    },
    2000,
  );
}

export async function setCampaignPhase(
  ctx: CoreContext,
  campaignId: number,
  phase: CampaignPhase,
): Promise<CampaignState> {
  await upsertCampaignPhase(ctx.db.global, campaignId, phase);
  const key = RedisKeys.campaignPhase(campaignId);
  await ctx.redis.cache.del(key);
  invalidateLocalHotKey(key);
  return getCurrentCampaignState(ctx);
}

export async function getEffectiveSystemFlags(ctx: CoreContext) {
  const key = RedisKeys.flagsGlobal();
  const stored = await getOrSetHotJson<FeatureFlagsState>(
    ctx.redis.cache,
    key,
    15,
    async () => {
      const rows = await listFeatureFlags(ctx.db.global);
      if (rows.length === 0) {
        return getFeatureFlags();
      }
      const next: Partial<FeatureFlagsState> = {
        rollouts: {},
      };
      for (const row of rows) {
        next.degradationLevel = row.degradation_level;
        if (row.flag_key === "greetings") next.greetings = row.enabled;
        if (row.flag_key === "teams") next.teams = row.enabled;
        if (row.flag_key === "santa") next.santa = row.enabled;
        if (row.flag_key === "pair") next.pair = row.enabled;
        if (row.flag_key === "groups") next.groups = row.enabled;
        if (row.flag_key === "shop") next.shop = row.enabled;
        if (next.rollouts) {
          next.rollouts[row.flag_key] = row.rollout_pct;
        }
      }
      return setFeatureFlags(next);
    },
    1500,
  );

  setFeatureFlags(stored);
  return getEffectiveFlagsForLevel(stored.degradationLevel);
}

export async function updateSystemFlags(
  ctx: CoreContext,
  patch: {
    degradationLevel?: DegradationLevel;
    greetings?: boolean;
    teams?: boolean;
    santa?: boolean;
    pair?: boolean;
    groups?: boolean;
    shop?: boolean;
    rollouts?: Record<string, number>;
  },
) {
  const merged = setFeatureFlags(patch);
  const flagNames: Array<keyof Omit<FeatureFlagsState, "degradationLevel" | "rollouts">> = [
    "greetings",
    "teams",
    "santa",
    "pair",
    "groups",
    "shop",
  ];
  for (const name of flagNames) {
    await saveFeatureFlag(
      ctx.db.global,
      name,
      merged[name],
      merged.rollouts[name] ?? 100,
      merged.degradationLevel,
    );
  }
  const key = RedisKeys.flagsGlobal();
  await ctx.redis.cache.del(key);
  invalidateLocalHotKey(key);
  return getEffectiveFlagsForLevel(merged.degradationLevel);
}
