import type { CircleStateResponse } from "@sa/contracts";

export interface StageProgressStats {
  stage: number;
  currentCount: number;
  prevMilestone: number;
  nextMilestone: number;
  remaining: number;
  stagePercent: number;
  overallPercent: number;
  isMaxStage: boolean;
}

export function computeStageProgress(friendsCount: number): StageProgressStats {
  const count = Math.max(0, Math.floor(friendsCount));
  if (count >= 15) {
    return {
      stage: 4,
      currentCount: count,
      prevMilestone: 15,
      nextMilestone: 15,
      remaining: 0,
      stagePercent: 100,
      overallPercent: 100,
      isMaxStage: true,
    };
  }
  const [stage, prevMilestone, nextMilestone] =
    count >= 10 ? [3, 10, 15] : count >= 5 ? [2, 5, 10] : count >= 3 ? [1, 3, 5] : [0, 0, 3];
  const span = Math.max(1, nextMilestone - prevMilestone);
  const stagePercent = Math.round(((count - prevMilestone) / span) * 100);
  const overallPercent = Math.round((count / 15) * 100);
  return {
    stage,
    currentCount: count,
    prevMilestone,
    nextMilestone,
    remaining: nextMilestone - count,
    stagePercent,
    overallPercent,
    isMaxStage: false,
  };
}

export interface FriendMetaInfo {
  countryCode?: string;
  phone?: string;
  maxScore?: number;
  answered?: boolean;
  invitedCount?: number;
}

export interface FriendScoreRow {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  percent: number;
  answered: boolean;
  invitedCount: number;
  wordLabel: string;
  countryCode?: string;
  phone?: string;
}

export interface FriendsSummaryStats {
  totalFriends: number;
  answeredCount: number;
  averageScore: number;
  averagePercent: number;
  topFriend: FriendScoreRow | null;
  ranked: FriendScoreRow[];
}

export function computeFriendsSummary(
  slots: CircleStateResponse["slots"],
  defaultMaxScore = 8,
  metaMap?: Record<string, FriendMetaInfo>,
): FriendsSummaryStats {
  const filled = slots.filter((s) => s.filled);
  if (filled.length === 0) {
    return { totalFriends: 0, answeredCount: 0, averageScore: 0, averagePercent: 0, topFriend: null, ranked: [] };
  }

  const ranked: FriendScoreRow[] = filled
    .map((s, idx) => {
      const id = s.userId ?? String(idx);
      const meta = metaMap?.[id];
      const answered = meta?.answered !== false;
      const rawScore = answered ? Math.max(0, s.score ?? 0) : 0;
      const maxScore =
        meta?.maxScore && meta.maxScore > 0 ? meta.maxScore : rawScore > defaultMaxScore ? 15 : defaultMaxScore;
      const clamped = Math.min(maxScore, rawScore);
      return {
        id,
        name: s.name ?? "Do'st",
        score: clamped,
        maxScore,
        percent: answered ? Math.round((clamped / maxScore) * 100) : 0,
        answered,
        invitedCount: Math.max(0, meta?.invitedCount ?? 0),
        wordLabel: s.wordLabel ?? "Do'st",
        ...(meta?.countryCode ? { countryCode: meta.countryCode } : {}),
        ...(meta?.phone ? { phone: meta.phone } : {}),
      };
    })
    .sort((a, b) => {
      if (a.answered !== b.answered) return a.answered ? -1 : 1;
      return b.percent - a.percent || b.score - a.score || b.invitedCount - a.invitedCount;
    });

  const answeredRows = ranked.filter((r) => r.answered);
  if (answeredRows.length === 0) {
    return {
      totalFriends: ranked.length,
      answeredCount: 0,
      averageScore: 0,
      averagePercent: 0,
      topFriend: null,
      ranked,
    };
  }

  const sumScore = answeredRows.reduce((acc, r) => acc + r.score, 0);
  const sumPct = answeredRows.reduce((acc, r) => acc + r.percent, 0);

  return {
    totalFriends: ranked.length,
    answeredCount: answeredRows.length,
    averageScore: Number((sumScore / answeredRows.length).toFixed(1)),
    averagePercent: Math.round(sumPct / answeredRows.length),
    topFriend: answeredRows[0] ?? null,
    ranked,
  };
}

export interface WordVoteBar {
  label: string;
  count: number;
  percentage: number;
}

export function computeWordDistribution(
  slots: CircleStateResponse["slots"],
  metaMap?: Record<string, FriendMetaInfo>,
): {
  totalVotes: number;
  topWord: string | null;
  bars: WordVoteBar[];
} {
  const filled = slots.filter((s, idx) => {
    if (!s.filled || !s.wordLabel || s.wordLabel.trim().length === 0) return false;
    const id = s.userId ?? String(idx);
    if (metaMap?.[id]?.answered === false) return false;
    if (metaMap && (s.wordLabel === "Do'st" || s.wordLabel === "Друг")) return false;
    return true;
  });
  if (filled.length === 0) {
    return { totalVotes: 0, topWord: null, bars: [] };
  }
  const counts = new Map<string, number>();
  for (const s of filled) {
    const lbl = s.wordLabel!.trim();
    counts.set(lbl, (counts.get(lbl) ?? 0) + 1);
  }
  const totalVotes = filled.length;
  const bars: WordVoteBar[] = [...counts.entries()]
    .map(([label, count]) => ({
      label,
      count,
      percentage: Math.round((count / totalVotes) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  return {
    totalVotes,
    topWord: bars[0]?.label ?? null,
    bars,
  };
}
