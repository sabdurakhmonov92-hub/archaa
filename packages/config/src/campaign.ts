import type { CampaignPhase } from "@sa/contracts";

export interface CampaignSchedule {
  id: number;
  name: string;
  warmupEndsAt: Date;
  opensAt: Date;
  yearSummaryAt: Date;
  preloadAt: Date;
  preMidnightAt: Date;
}

export function getActiveCampaign(now = new Date()): CampaignSchedule {
  const year = now.getUTCMonth() === 0 && now.getUTCDate() <= 15
    ? now.getUTCFullYear()
    : now.getUTCFullYear() + 1;

  // Dec 20 00:00 Asia/Tashkent (UTC+5) = Dec 19 19:00 UTC
  const warmupEndsAt = new Date(Date.UTC(year - 1, 11, 19, 19, 0, 0));
  // 1-yanvar 00:00 Asia/Tashkent (UTC+5) = 31-dekabr 19:00 UTC
  const opensAt = new Date(Date.UTC(year - 1, 11, 31, 19, 0, 0));
  // 28-dekabr 00:00 Asia/Tashkent (UTC+5) = 27-dekabr 19:00 UTC
  const yearSummaryAt = new Date(Date.UTC(year - 1, 11, 27, 19, 0, 0));
  // 29-dekabr 00:00 Asia/Tashkent (UTC+5) = 28-dekabr 19:00 UTC
  const preloadAt = new Date(Date.UTC(year - 1, 11, 28, 19, 0, 0));
  // 31-dekabr 23:00 Asia/Tashkent (UTC+5) = 31-dekabr 18:00 UTC
  const preMidnightAt = new Date(Date.UTC(year - 1, 11, 31, 18, 0, 0));

  return {
    id: year,
    name: `Sirli Archa ${year}`,
    warmupEndsAt,
    opensAt,
    yearSummaryAt,
    preloadAt,
    preMidnightAt,
  };
}

export function computeCampaignPhase(now = new Date(), schedule = getActiveCampaign(now)): CampaignPhase {
  const t = now.getTime();
  if (t >= schedule.opensAt.getTime() + 48 * 3600 * 1000) {
    return "post_holiday";
  }
  if (t >= schedule.opensAt.getTime()) {
    return "midnight_unlock";
  }
  if (t >= schedule.preMidnightAt.getTime()) {
    return "pre_midnight";
  }
  return "open";
}

export function isYearSummaryUnlocked(now = new Date(), schedule = getActiveCampaign(now)): boolean {
  return now.getTime() >= schedule.yearSummaryAt.getTime();
}

export function isPreloadWindow(now = new Date(), schedule = getActiveCampaign(now)): boolean {
  return now.getTime() >= schedule.preloadAt.getTime();
}

export function isSubmissionFrozen(now = new Date(), schedule = getActiveCampaign(now)): boolean {
  return now.getTime() >= schedule.preMidnightAt.getTime() && now.getTime() < schedule.opensAt.getTime();
}

export function isMidnightUnlocked(now = new Date(), schedule = getActiveCampaign(now)): boolean {
  return now.getTime() >= schedule.opensAt.getTime();
}
