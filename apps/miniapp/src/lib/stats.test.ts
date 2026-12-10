import { describe, it, expect } from "vitest";
import { computeFriendsSummary, computeStageProgress, computeWordDistribution } from "./stats";

describe("stats calculations", () => {
  it("computes stage milestones and remaining friends accurately", () => {
    expect(computeStageProgress(0)).toMatchObject({ stage: 0, nextMilestone: 3, remaining: 3, stagePercent: 0, overallPercent: 0, isMaxStage: false });
    expect(computeStageProgress(2)).toMatchObject({ stage: 0, nextMilestone: 3, remaining: 1, stagePercent: 67 });
    expect(computeStageProgress(3)).toMatchObject({ stage: 1, prevMilestone: 3, nextMilestone: 5, remaining: 2, stagePercent: 0 });
    expect(computeStageProgress(5)).toMatchObject({ stage: 2, prevMilestone: 5, nextMilestone: 10, remaining: 5 });
    expect(computeStageProgress(10)).toMatchObject({ stage: 3, prevMilestone: 10, nextMilestone: 15, remaining: 5 });
    expect(computeStageProgress(15)).toMatchObject({ stage: 4, remaining: 0, stagePercent: 100, overallPercent: 100, isMaxStage: true });
    expect(computeStageProgress(18)).toMatchObject({ stage: 4, currentCount: 18, remaining: 0, isMaxStage: true });
  });

  it("computes ranked friends and average percentages safely", () => {
    expect(computeFriendsSummary([]).totalFriends).toBe(0);
    const summary = computeFriendsSummary(
      [
        { slotIndex: 0, filled: true, userId: "1", name: "Madina", username: null, avatarColor: "#fff", score: 6, wordLabel: "Samimiy", joinedAt: null },
        { slotIndex: 1, filled: true, userId: "2", name: "Nilufar", username: null, avatarColor: "#fff", score: 8, wordLabel: "Mehribon", joinedAt: null },
        { slotIndex: 2, filled: true, userId: "3", name: "Sardor", username: null, avatarColor: "#fff", score: 7, wordLabel: "Samimiy", joinedAt: null },
      ],
      8,
      { "1": { countryCode: "UZ", phone: "+998901112233", maxScore: 8 } },
    );
    expect(summary.totalFriends).toBe(3);
    expect(summary.averageScore).toBe(7);
    expect(summary.averagePercent).toBe(88);
    expect(summary.topFriend?.name).toBe("Nilufar");
    expect(summary.ranked.find((r) => r.id === "1")).toMatchObject({ countryCode: "UZ", phone: "+998901112233" });

    expect(computeWordDistribution([])).toEqual({ totalVotes: 0, topWord: null, bars: [] });
    const dist = computeWordDistribution([
      { slotIndex: 0, filled: true, userId: "1", name: "Madina", username: null, avatarColor: "#fff", score: 6, wordLabel: "Samimiy", joinedAt: null },
      { slotIndex: 1, filled: true, userId: "2", name: "Nilufar", username: null, avatarColor: "#fff", score: 8, wordLabel: "Mehribon", joinedAt: null },
      { slotIndex: 2, filled: true, userId: "3", name: "Sardor", username: null, avatarColor: "#fff", score: 7, wordLabel: "Samimiy", joinedAt: null },
    ]);
    expect(dist.totalVotes).toBe(3);
    expect(dist.topWord).toBe("Samimiy");
    expect(dist.bars[0]).toEqual({ label: "Samimiy", count: 2, percentage: 67 });
  });

  it("excludes unanswered link-only visitors from quiz average and word votes", () => {
    const slots = [
      { slotIndex: 0, filled: true, userId: "1", name: "Lider", username: null, avatarColor: "#fff", score: 0, wordLabel: "Do'st", joinedAt: null },
      { slotIndex: 1, filled: true, userId: "2", name: "Madina", username: null, avatarColor: "#fff", score: 6, wordLabel: "Samimiy", joinedAt: null },
    ];
    const meta = {
      "1": { answered: false, maxScore: 8, invitedCount: 2 },
      "2": { answered: true, maxScore: 8, invitedCount: 0 },
    };
    const summary = computeFriendsSummary(slots, 8, meta);
    expect(summary.totalFriends).toBe(2);
    expect(summary.answeredCount).toBe(1);
    expect(summary.averageScore).toBe(6);
    expect(summary.averagePercent).toBe(75);
    expect(summary.topFriend?.name).toBe("Madina");
    expect(summary.ranked[1]).toMatchObject({ name: "Lider", answered: false, invitedCount: 2 });

    const dist = computeWordDistribution(slots, meta);
    expect(dist.totalVotes).toBe(1);
    expect(dist.topWord).toBe("Samimiy");
  });
});
