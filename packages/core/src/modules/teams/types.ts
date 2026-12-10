import type { TeamKind } from "@sa/contracts";

export interface TeamRecord {
  teamId: string;
  kind: TeamKind;
  name: string;
  region: string | null;
  score: number;
  membersCount: number;
}
