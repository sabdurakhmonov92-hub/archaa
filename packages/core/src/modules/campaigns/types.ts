import type { CampaignPhase, DegradationLevel } from "@sa/contracts";

export interface CampaignState {
  campaignId: number;
  name: string;
  phase: CampaignPhase;
  opensAt: string;
  yearSummaryAt: string;
  preloadAt: string;
  preMidnightAt: string;
}

export interface FeatureFlagsState {
  degradationLevel: DegradationLevel;
  greetings: boolean;
  teams: boolean;
  santa: boolean;
  pair: boolean;
  groups: boolean;
  shop: boolean;
  rollouts: Record<string, number>;
}
