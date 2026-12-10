import type { LeaderboardType } from "@sa/contracts";

export interface LeaderboardQuery {
  type: LeaderboardType;
  scopeId?: string;
}
