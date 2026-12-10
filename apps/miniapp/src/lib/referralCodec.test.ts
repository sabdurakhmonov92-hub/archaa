import { describe, it, expect } from "vitest";
import {
  buildResultReportParam,
  decodeReferralPayload,
  decodeSyncPayload,
  encodeReferralPayload,
  encodeSyncPayload,
  generateDefaultAnswers,
  selectDeckQuestions,
} from "./referralCodec";
import {
  buildFriendDisplayOptions,
  FLAGSHIP_QUESTIONS,
  pickFreshDeckSeed,
  SITUATIONAL_ARCHETYPES,
  TOTAL_UNIQUE_QUESTION_COMBINATIONS,
} from "../data/questionBank";

describe("referralCodec", () => {
  it("encodes and decodes referral payloads within Telegram 64-char limit", () => {
    const code = encodeReferralPayload({
      tgId: 8203183472,
      name: "Sardorbek",
      countryIdx: 0,
      deckSeed: 19,
      answers: [2, 0, 3, 1, 2, 3, 0, 1],
    });
    expect(code.length).toBeLessThanOrEqual(64);
    expect(code.startsWith("r_")).toBe(true);

    const decoded = decodeReferralPayload(code);
    expect(decoded).not.toBeNull();
    expect(decoded?.tgId).toBe(8203183472);
    expect(decoded?.name).toBe("Sardorbek");
    expect(decoded?.countryIdx).toBe(0);
    expect(decoded?.deckSeed).toBe(19);
    expect(decoded?.answers).toEqual([2, 0, 3, 1, 2, 3, 0, 1]);
  });

  it("round-trips wide 16-bit deckSeed in r_ links under 64 chars and keeps v1 decoding", () => {
    const code = encodeReferralPayload({
      tgId: 8203183472,
      name: "Александра",
      countryIdx: 3,
      deckSeed: 54321,
      answers: [3, 3, 0, 1, 2, 1, 0, 2],
    });
    expect(code.startsWith("r_")).toBe(true);
    expect(code.length).toBeLessThanOrEqual(64);
    const d = decodeReferralPayload(code);
    expect(d?.deckSeed).toBe(54321);
    expect(d?.countryIdx).toBe(3);
    expect(d?.answers).toEqual([3, 3, 0, 1, 2, 1, 0, 2]);
    // legacy v1 payload: version 1, seed 19, country 0
    const v1 = new Uint8Array([1, 19, 0, 0, 0, 0, 0, 0, 0, 42, 65, 108, 105]);
    let bin = "";
    v1.forEach((b) => (bin += String.fromCharCode(b)));
    const legacy = `r_${btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")}`;
    expect(decodeReferralPayload(legacy)).toMatchObject({ tgId: 42, name: "Ali", deckSeed: 19 });
  });

  it("generates deterministic, unique, well-formed viral decks across a huge seed space", () => {
    for (const seed of [0, 7, 999, 31337, 65535]) {
      const a = selectDeckQuestions(seed, 20);
      const b = selectDeckQuestions(seed, 20);
      expect(a).toEqual(b);
      expect(new Set(a.map((q) => q.id)).size).toBe(20);
      expect(new Set(a.map((q) => q.textUz)).size).toBe(20);
      for (const q of a) {
        expect(q.textUz).toContain("{name}");
        expect(q.textRu).toContain("{name}");
        expect(q.optionsUz.every((o) => o.trim().length > 0)).toBe(true);
        expect(q.optionsRu.every((o) => o.trim().length > 0)).toBe(true);
        expect(new Set(q.optionsUz).size).toBe(4);
      }
    }
    const signatures = new Set<string>();
    for (let s = 0; s < 400; s++) {
      signatures.add(selectDeckQuestions(s * 163, 8).map((q) => `${q.id}:${q.optionsUz[0]}`).join("|"));
    }
    expect(signatures.size).toBe(400);
    expect(TOTAL_UNIQUE_QUESTION_COMBINATIONS).toBeGreaterThan(400000);
  });

  it("ensures every prompt in the entire bank uses {name}, zero options leak braces or 3D", () => {
    const allUzPrompts = new Set<string>();
    const allRuPrompts = new Set<string>();
    for (const q of FLAGSHIP_QUESTIONS) {
      expect(q.textUz).toContain("{name}");
      expect(q.textRu).toContain("{name}");
      expect(allUzPrompts.has(q.textUz)).toBe(false);
      expect(allRuPrompts.has(q.textRu)).toBe(false);
      allUzPrompts.add(q.textUz);
      allRuPrompts.add(q.textRu);
      for (const opt of [...q.optionsUz, ...q.optionsRu]) {
        expect(opt).not.toMatch(/[{}]/);
        expect(opt).not.toMatch(/3d/i);
      }
    }
    for (const arch of SITUATIONAL_ARCHETYPES) {
      expect(arch.prompts.length).toBeGreaterThanOrEqual(6);
      expect(arch.options.length).toBeGreaterThanOrEqual(12);
      for (const p of arch.prompts) {
        expect(p.uz, `arch ${arch.id} uz: ${p.uz}`).toContain("{name}");
        expect(p.ru, `arch ${arch.id} ru: ${p.ru}`).toContain("{name}");
        expect(allUzPrompts.has(p.uz)).toBe(false);
        expect(allRuPrompts.has(p.ru)).toBe(false);
        allUzPrompts.add(p.uz);
        allRuPrompts.add(p.ru);
      }
      for (const o of arch.options) {
        expect(o.uz).not.toMatch(/[{}]/);
        expect(o.ru).not.toMatch(/[{}]/);
        expect(o.uz).not.toMatch(/3d/i);
        expect(o.ru).not.toMatch(/3d/i);
      }
    }
    expect(allUzPrompts.size).toBeGreaterThanOrEqual(1000);
    expect(allRuPrompts.size).toBeGreaterThanOrEqual(1000);
  });

  it("avoids back-to-back repeated questions when shuffling with pickFreshDeckSeed", () => {
    const seen = new Set<number>();
    let seed = 42;
    let totalPicked = 0;
    for (let round = 0; round < 16; round++) {
      const deck = selectDeckQuestions(seed, 8);
      for (const q of deck) {
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
        totalPicked += 1;
      }
      seed = pickFreshDeckSeed(seen, 8, seed);
    }
    expect(totalPicked).toBe(128);
  });

  it("always shows exactly 4 friend options and hides the custom option among them", () => {
    const base = ["A", "B", "C", "D"] as const;
    expect(buildFriendDisplayOptions(base, undefined, 2, 5, 0).map((o) => o.originalIdx)).toEqual([0, 1, 2, 3]);
    const slots = new Set<number>();
    for (let step = 0; step < 12; step++) {
      for (const correct of [0, 1, 2, 3, 4]) {
        const out = buildFriendDisplayOptions(base, "Mening javobim", correct, 123, step);
        expect(out).toHaveLength(4);
        const idxs = out.map((o) => o.originalIdx);
        expect(idxs).toContain(4);
        expect(idxs).toContain(correct);
        expect(new Set(idxs).size).toBe(4);
        slots.add(idxs.indexOf(4));
      }
    }
    expect(slots.size).toBe(4);
  });

  it("generates distinct question decks for different users", () => {
    const d1 = selectDeckQuestions(3, 8).map((q) => q.id);
    const d2 = selectDeckQuestions(14, 8).map((q) => q.id);
    expect(d1).toHaveLength(8);
    expect(d1).not.toEqual(d2);
    expect(generateDefaultAnswers(3, 8)).toHaveLength(8);
  });

  it("encodes and decodes bot sync payload with country, phone, and wordId", () => {
    const sync = encodeSyncPayload(2, [
      { name: "Madina", score: 7, total: 8, countryCode: "UZ", phone: "+998901234567", wordId: 3 },
      { name: "Jasur", score: 5, total: 8, countryCode: "KZ", wordId: 2 },
    ]);
    const out = decodeSyncPayload(sync);
    expect(out?.count).toBe(2);
    expect(out?.friends[0]).toMatchObject({ name: "Madina", score: 7, total: 8, countryCode: "UZ", phone: "+998901234567", wordId: 3 });
    expect(out?.friends[1]).toMatchObject({ name: "Jasur", score: 5, total: 8, countryCode: "KZ", wordId: 2 });
  });

  it("builds result report deep link param within 64 chars", () => {
    const p = buildResultReportParam(8203183472, 7, 8, "UZ", "+998 90 123 45 67", 5);
    expect(p).toBe("d_8203183472_7_8_UZ_w5_998901234567");
    expect(p.length).toBeLessThanOrEqual(64);
    expect(buildResultReportParam(8203183472, 6, 8, "KZ", "+7", 2)).toBe("d_8203183472_6_8_KZ_w2");
  });

  it("round-trips v2 referral payloads with custom 5th option (index 4)", () => {
    const code = encodeReferralPayload({
      tgId: 8203183472,
      name: "Sardor",
      countryIdx: 0,
      deckSeed: 12,
      answers: [4, 1, 2, 0, 4, 3, 1, 2],
      customOptions: { "0": "Manti va choy", "4": "Buxoroga sayohat" },
    });
    expect(code.startsWith("r2_")).toBe(true);
    const decoded = decodeReferralPayload(code);
    expect(decoded).toEqual({
      tgId: 8203183472,
      name: "Sardor",
      countryIdx: 0,
      deckSeed: 12,
      answers: [4, 1, 2, 0, 4, 3, 1, 2],
      customOptions: { "0": "Manti va choy", "4": "Buxoroga sayohat" },
    });
  });
});
