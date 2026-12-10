import type { DegradationLevel } from "@sa/contracts";
import { createHash } from "node:crypto";

export interface FeatureFlagConfig {
  degradationLevel: DegradationLevel;
  greetings: boolean;
  teams: boolean;
  santa: boolean;
  pair: boolean;
  groups: boolean;
  shop: boolean;
  rollouts: Record<string, number>; // 0..100 percent
}

const DEFAULT_FLAGS: FeatureFlagConfig = {
  degradationLevel: "L0",
  greetings: true,
  teams: true,
  santa: true,
  pair: true,
  groups: true,
  shop: true,
  rollouts: {},
};

let currentFlags: FeatureFlagConfig = { ...DEFAULT_FLAGS };

export function getFeatureFlags(): FeatureFlagConfig {
  return currentFlags;
}

export function setFeatureFlags(patch: Partial<FeatureFlagConfig>): FeatureFlagConfig {
  currentFlags = {
    ...currentFlags,
    ...patch,
    rollouts: {
      ...currentFlags.rollouts,
      ...(patch.rollouts ?? {}),
    },
  };
  return currentFlags;
}

/**
 * Deterministic percentage rollout by userId so each user sees consistent behavior
 * without server restarts.
 */
export function isPercentageEnabled(flagName: string, userId: string): boolean {
  const pct = currentFlags.rollouts[flagName];
  if (pct === undefined) return true;
  if (pct <= 0) return false;
  if (pct >= 100) return true;
  const hash = createHash("sha256").update(`${flagName}:${userId}`).digest();
  const bucket = (hash.readUInt16BE(0) % 100) + 1;
  return bucket <= pct;
}

export interface SystemMetricsSnapshot {
  p95LatencyMs: number;
  errorRatePercent: number;
  p1QueueLagSeconds: number;
  dbLoadPercent: number;
}

/**
 * Evaluates Appendix C automatic degradation rules (L0 -> L3).
 */
export function evaluateDegradationLevel(metrics: SystemMetricsSnapshot): DegradationLevel {
  if (metrics.dbLoadPercent > 90 || metrics.p1QueueLagSeconds > 300 || metrics.errorRatePercent > 10) {
    return "L3";
  }
  if (metrics.p95LatencyMs > 2000 || metrics.p1QueueLagSeconds > 120 || metrics.dbLoadPercent > 70) {
    return "L2";
  }
  if (metrics.p95LatencyMs > 1000 || metrics.errorRatePercent > 2) {
    return "L1";
  }
  return "L0";
}

export function getEffectiveFlagsForLevel(level = currentFlags.degradationLevel) {
  return {
    degradationLevel: level,
    greetings: level === "L0" || level === "L1" ? currentFlags.greetings : false,
    teams: level !== "L3" ? currentFlags.teams : false,
    santa: level !== "L3" ? currentFlags.santa : false,
    pair: level !== "L3" ? currentFlags.pair : false,
    groups: level === "L0" || level === "L1" ? currentFlags.groups : false,
    shop: level !== "L3" ? currentFlags.shop : false,
  };
}
