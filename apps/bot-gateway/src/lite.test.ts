import { createHmac } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getEnv } from "@sa/config";
import { buildStartMenuKeyboard, extractDeepLinkParam } from "./bot.js";
import { buildLiteHttpApp } from "./liteApi.js";
import {
  decodeMiniReferral,
  encodeMiniReferral,
  encodeSyncStartApp,
  getUserFullSnapshot,
} from "./referralStore.js";

const TEST_BOT_TOKEN = "999888777:AAFakeTokenForIntegrationTesting123456";

function signInitData(user: { id: number; first_name: string; username?: string; language_code?: string }): string {
  const params = new URLSearchParams();
  params.set("auth_date", String(Math.floor(Date.now() / 1000)));
  params.set("user", JSON.stringify(user));
  const pairs: string[] = [];
  for (const [k, v] of params.entries()) pairs.push(`${k}=${v}`);
  pairs.sort((a, b) => a.localeCompare(b));
  const secret = createHmac("sha256", "WebAppData").update(TEST_BOT_TOKEN).digest();
  const hash = createHmac("sha256", secret).update(pairs.join("\n")).digest("hex");
  params.set("hash", hash);
  return params.toString();
}

describe("Lite unified backend & referral calculations", () => {
  let tmpDir: string;
  let dbFile: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "sa-lite-test-"));
    dbFile = path.join(tmpDir, "referrals.json");
    process.env.LITE_DATA_FILE = dbFile;
  });

  afterEach(() => {
    delete process.env.LITE_DATA_FILE;
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("migrates legacy referrals, marks zero-score visit as unanswered, and awards +50 once", () => {
    fs.writeFileSync(
      dbFile,
      JSON.stringify({
        users: {
          "1001": [{ tgId: 1002, name: "Lider", score: 0, total: 8, joinedAt: "2026-12-09T10:00:00.000Z" }],
        },
      }),
      "utf8",
    );
    const snap = getUserFullSnapshot(1001);
    expect(snap.progression.directFriendsCount).toBe(1);
    expect(snap.progression.answeredCount).toBe(0);
    expect(snap.progression.averagePercent).toBe(0);
    expect(snap.friends[0]?.answered).toBe(false);
    expect(snap.profile.points).toBe(50);

    // Calling again is idempotent
    const snap2 = getUserFullSnapshot(1001);
    expect(snap2.profile.points).toBe(50);

    // Compact sync uses -1 sentinel for unanswered friends
    const sync = encodeSyncStartApp(snap.friends);
    const decoded = JSON.parse(Buffer.from(sync.slice(2), "base64url").toString("utf8"));
    expect(decoded.f[0][1]).toBe(-1);
  });

  it("runs full multi-level referral chain (A -> B -> C), server-side quiz scoring, letters, ledger, and Santa", async () => {
    const notifications: Array<{ tgId: number; html: string }> = [];
    const env = getEnv({
      NODE_ENV: "test",
      BOT_TOKEN: TEST_BOT_TOKEN,
      BOT_USERNAME: "archaa_ai",
      JWT_SECRET: "unit-test-jwt-secret-minimum-32-chars",
      MINIAPP_URL: "https://example.trycloudflare.com",
    });
    const app = buildLiteHttpApp({
      env,
      notifyUser: async (tgId, html) => {
        notifications.push({ tgId, html });
      },
    });

    const authA = { "x-telegram-init-data": signInitData({ id: 101, first_name: "Ali", username: "ali" }) };
    const authB = { "x-telegram-init-data": signInitData({ id: 102, first_name: "Lider", username: "lider" }) };
    const authC = { "x-telegram-init-data": signInitData({ id: 103, first_name: "Madina", username: "madina" }) };

    // Unauthenticated call rejected
    const unauth = await app.inject({ method: "GET", url: "/api/state" });
    expect(unauth.statusCode).toBe(401);

    // A completes onboarding (+25) and saves a 5-question quiz (+20)
    const pA = await app.inject({
      method: "PATCH",
      url: "/api/profile",
      headers: authA,
      payload: { name: "Ali", countryCode: "UZ", onboarded: true },
    });
    expect(pA.statusCode).toBe(200);
    expect(pA.headers["x-session-token"]).toBeTruthy();
    expect(pA.json().profile.points).toBe(25);

    const qA = await app.inject({
      method: "POST",
      url: "/api/quiz",
      headers: authA,
      payload: { deckSeed: 5, questionCount: 5, myAnswers: [1, 2, 3, 0, 1], selfWordId: 3, markSaved: true },
    });
    expect(qA.json().profile.points).toBe(45);

    // B visits A's referral link -> A gets +50 and notification
    const refA = encodeMiniReferral({ tgId: 101, name: "Ali", countryCode: "UZ", deckSeed: 5, answers: [1, 2, 3, 0, 1] });
    expect(decodeMiniReferral(refA)?.tgId).toBe(101);
    const visitB = await app.inject({
      method: "POST",
      url: "/api/referral/visit",
      headers: authB,
      payload: { refParam: refA },
    });
    expect(visitB.json()).toMatchObject({ ok: true, recorded: true, isNew: true, inviterTotalCount: 1 });
    expect(notifications.some((n) => n.tgId === 101 && n.html.includes("+50"))).toBe(true);

    // B submits quiz answers to A (4/5 correct -> 80%): A gets +20, B gets 20 + 8 = +28
    const guessB = await app.inject({
      method: "POST",
      url: "/api/quiz/101/guess",
      headers: authB,
      payload: { answers: [1, 2, 3, 0, 0], wordId: 2, countryCode: "UZ", phone: "+998901234567" },
    });
    expect(guessB.json()).toMatchObject({ ok: true, score: 4, maxScore: 5, percent: 80, friendPointsAwarded: 28 });

    // C visits B's referral link -> B gets +50 (direct), A gets +25 (2nd-level network!)
    const visitC = await app.inject({
      method: "POST",
      url: "/api/referral/visit",
      headers: authC,
      payload: { inviterTgId: 102, inviterName: "Lider" },
    });
    expect(visitC.json()).toMatchObject({ ok: true, isNew: true, inviterTotalCount: 1 });

    // Verify A's updated full snapshot: 1 direct + 1 network = 2 total, points = 25+20+50+20+25 = 140
    const stateA = (await app.inject({ method: "GET", url: "/api/state", headers: authA })).json();
    expect(stateA.progression).toMatchObject({
      directFriendsCount: 1,
      networkFriendsCount: 1,
      friendsCount: 2,
      answeredCount: 1,
      averagePercent: 80,
    });
    expect(stateA.friends[0].invitedCount).toBe(1);
    expect(stateA.profile.points).toBe(140);
    expect(stateA.wordDistribution).toEqual([{ label: "Hazilkash", count: 1, percentage: 100 }]);
    expect(stateA.operations.length).toBeGreaterThanOrEqual(5);

    // Cycle check: A visiting C's referral link must not create infinite loop
    const cycleTry = await app.inject({
      method: "POST",
      url: "/api/referral/visit",
      headers: authA,
      payload: { inviterTgId: 103 },
    });
    expect(cycleTry.statusCode).toBe(200);
    const stateCAfter = (await app.inject({ method: "GET", url: "/api/state", headers: authC })).json();
    expect(stateCAfter.progression.directFriendsCount).toBe(1);

    // B sends sealed letter to A -> A gets +15, B gets +10; text stays sealed before midnight
    const sendL = await app.inject({
      method: "POST",
      url: "/api/letters",
      headers: authB,
      payload: { toTgId: 101, text: "Yangi yilingiz muborak, Ali!", hintType: "emoji", hintText: "🎄" },
    });
    const capsuleId = sendL.json().capsuleId as string;
    expect(sendL.json().senderPointsAwarded).toBe(10);

    const stateAWithLetter = (await app.inject({ method: "GET", url: "/api/state", headers: authA })).json();
    expect(stateAWithLetter.letters).toHaveLength(1);
    expect(stateAWithLetter.letters[0].text).toBeNull();

    // A guesses author wrong (103), then right (102 -> +25)
    const wrongGuess = await app.inject({
      method: "POST",
      url: `/api/letters/${capsuleId}/guess-who`,
      headers: authA,
      payload: { candidateTgId: 103 },
    });
    expect(wrongGuess.json()).toMatchObject({ ok: true, correct: false, attemptsLeft: 1 });

    const rightGuess = await app.inject({
      method: "POST",
      url: `/api/letters/${capsuleId}/guess-who`,
      headers: authA,
      payload: { candidateTgId: 102 },
    });
    expect(rightGuess.json()).toMatchObject({ ok: true, correct: true, revealedName: "Lider" });

    // Hourly gift grants reward once and blocks immediate repeat
    const gift1 = await app.inject({ method: "POST", url: "/api/hourly-gift", headers: authA });
    expect(gift1.json().ok).toBe(true);
    expect(gift1.json().pointsEarned).toBeGreaterThan(0);
    const gift2 = await app.inject({ method: "POST", url: "/api/hourly-gift", headers: authA });
    expect(gift2.json().ok).toBe(false);

    // Global leaderboard omits private phone numbers
    const lb = await app.inject({ method: "GET", url: "/api/leaderboards" });
    expect(lb.statusCode).toBe(200);
    expect(JSON.stringify(lb.json())).not.toContain("998901234567");

    await app.close();
  });

  it("uses url buttons in group chats and extracts deep-link params from pasted t.me URLs", () => {
    const env = getEnv({
      NODE_ENV: "test",
      BOT_USERNAME: "archaa_ai",
      MINIAPP_URL: "https://example.trycloudflare.com",
    });
    const privKb = buildStartMenuKeyboard(env, undefined, true).inline_keyboard;
    const grpKb = buildStartMenuKeyboard(env, undefined, false).inline_keyboard;
    expect("web_app" in privKb[0]![0]!).toBe(true);
    expect("url" in grpKb[0]![0]!).toBe(true);

    expect(extractDeepLinkParam("https://t.me/archaa_ai?start=r_AQIDBAUGBwgJCg")).toBe("r_AQIDBAUGBwgJCg");
    expect(extractDeepLinkParam("t.me/archaa_ai/app?startapp=letter_12345")).toBe("letter_12345");
    expect(extractDeepLinkParam("r_rawcode")).toBe("r_rawcode");
  });
});
