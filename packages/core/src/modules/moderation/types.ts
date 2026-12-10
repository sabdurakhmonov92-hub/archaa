export type ModerationVerdict = "approved" | "pending" | "blocked";

export interface ModerationCheckResult {
  verdict: ModerationVerdict;
  reasons: string[];
}

export interface ReportRecord {
  reportId: string;
  reporterId: string;
  targetType: string;
  targetId: string;
  reason: string;
  comment: string | null;
  status: string;
  resolvedBy: string | null;
  createdAt: string;
}
