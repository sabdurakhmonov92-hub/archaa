import { describe, it, expect } from "vitest";
import {
  circleModule,
  greetingModule,
  moderationModule,
  notificationsModule,
  santaModule,
} from "./index.js";

describe("@sa/core domain logic", () => {
  it("computes 7-stage visual tree and 0..3 backend stage accurately", () => {
    expect(circleModule.computeVisualStage(0)).toBe(1);
    expect(circleModule.computeVisualStage(1)).toBe(2);
    expect(circleModule.computeVisualStage(3)).toBe(3);
    expect(circleModule.computeVisualStage(5)).toBe(4);
    expect(circleModule.computeVisualStage(7)).toBe(5);
    expect(circleModule.computeVisualStage(10)).toBe(6);
    expect(circleModule.computeVisualStage(15)).toBe(7);

    expect(circleModule.computeBackendStage(6)).toBe(0);
    expect(circleModule.computeBackendStage(7)).toBe(1);
    expect(circleModule.computeBackendStage(10)).toBe(2);
    expect(circleModule.computeBackendStage(15)).toBe(3);
  });

  it("solves Secret Santa Hamiltonian cycle respecting exclusions", () => {
    const members = [
      { groupId: "1", userId: "10", name: "Ali", username: null, exclusions: ["20"], joinedAt: "" },
      { groupId: "1", userId: "20", name: "Vali", username: null, exclusions: ["30"], joinedAt: "" },
      { groupId: "1", userId: "30", name: "Guli", username: null, exclusions: ["40"], joinedAt: "" },
      { groupId: "1", userId: "40", name: "Zarina", username: null, exclusions: ["10"], joinedAt: "" },
    ];
    const assignments = santaModule.solveHamiltonianCycle(members);
    expect(assignments).toHaveLength(4);
    for (const a of assignments) {
      expect(a.giverId).not.toBe(a.recipientId);
      const giver = members.find((m) => m.userId === a.giverId)!;
      expect(giver.exclusions).not.toContain(a.recipientId);
    }
    const recipients = new Set(assignments.map((a) => a.recipientId));
    expect(recipients.size).toBe(4);
  });

  it("filters harmful/PII letter content deterministically", () => {
    expect(moderationModule.moderateText("Yangi yiling bilan, do'stim!").verdict).toBe("approved");
    expect(moderationModule.moderateText("Click https://evil.example.com").verdict).toBe("blocked");
    expect(moderationModule.moderateText("Mening raqamim +998 90 123 45 67").verdict).toBe("pending");
  });

  it("checks Tashkent quiet hours (22:00-08:00 UTC+5) and deterministic greeting cache keys", () => {
    // 18:00 UTC = 23:00 Tashkent (quiet)
    expect(notificationsModule.isTashkentQuietHours(new Date("2026-12-25T18:00:00Z"))).toBe(true);
    // 06:00 UTC = 11:00 Tashkent (active)
    expect(notificationsModule.isTashkentQuietHours(new Date("2026-12-25T06:00:00Z"))).toBe(false);

    const k1 = greetingModule.computeGreetingCacheKey({
      templateSlug: "emerald-gold",
      recipientName: "Aziza",
      role: "dost",
      wishText: "Yangi yil muborak!",
      font: "classic",
      lang: "uz",
    });
    const k2 = greetingModule.computeGreetingCacheKey({
      templateSlug: "emerald-gold",
      recipientName: "Aziza",
      role: "dost",
      wishText: "Yangi yil muborak!",
      font: "classic",
      lang: "uz",
    });
    expect(k1).toBe(k2);
    expect(k1).toHaveLength(32);
  });
});
