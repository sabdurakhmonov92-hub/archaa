import type { Language } from "@sa/contracts";
import { getTelegramWebApp } from "./telegram";

const API_OVERRIDE_KEY = "sa_api_base_override_v1";

export const DEFAULT_BOT_USERNAME =
  ((import.meta.env.VITE_BOT_USERNAME as string | undefined) ?? "archaa_ai").replace(/^@/, "");

function isAllowedApiOrigin(raw: string): boolean {
  try {
    const u = new URL(raw);
    if (u.protocol === "https:") return true;
    return u.protocol === "http:" && (u.hostname === "localhost" || u.hostname === "127.0.0.1");
  } catch {
    return false;
  }
}

export function getApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    try {
      const param = new URLSearchParams(window.location.search).get("api")?.trim();
      if (param && isAllowedApiOrigin(param)) {
        const clean = param.replace(/\/$/, "");
        window.sessionStorage.setItem(API_OVERRIDE_KEY, clean);
        return clean;
      }
      const saved = window.sessionStorage.getItem(API_OVERRIDE_KEY);
      if (saved && isAllowedApiOrigin(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }
  const envUrl = (import.meta.env.VITE_API_URL as string | undefined)?.trim();
  return envUrl ? envUrl.replace(/\/$/, "") : "";
}

let sessionJwt: string | null = null;

export function setSessionJwt(token: string | null): void {
  sessionJwt = token;
}

export interface LiteOperationItem {
  id: string;
  type: string;
  titleUz: string;
  titleRu: string;
  deltaPoints: number;
  balanceAfter: number;
  createdAt: string;
}

export interface LiteClueItem {
  id: string;
  capsuleId: string;
  textUz: string;
  textRu: string;
  unlockedAt: number;
}

export interface LiteFriendItem {
  tgId: number;
  name: string;
  username?: string;
  score: number;
  total: number;
  answered: boolean;
  wordId?: number;
  wordLabel?: string;
  countryCode?: string;
  phone?: string;
  joinedAt: string;
  answeredAt?: string;
  invitedCount: number;
}

export interface LiteLetterItem {
  capsuleId: string;
  hintType: "anonymous" | "emoji" | "initial" | "named";
  hintText: string | null;
  senderDisplay: string | null;
  isSelfNote: boolean;
  status: "sealed" | "unlocked";
  deliverAt: string;
  guessAttemptsLeft: number;
  guessedCorrectly: boolean;
  text: string | null;
  replyText: string | null;
  createdAt: string;
}

export interface LiteUserProfile {
  tgId: number;
  name: string;
  username?: string;
  lang: Language;
  onboarded: boolean;
  countryCode: string;
  countryLabel: string;
  countryFlag: string;
  phone?: string;
  activeTree: string;
  activePresetId: string;
  placedOrnaments: string[];
  selfWordId: number;
  deckSeed: number;
  questionCount: number;
  myAnswers: number[];
  customOptions?: Record<string, string>;
  quizSaved: boolean;
  referredByTgId?: number;
  points: number;
  streak: number;
  lastHourlyClaimAt: number | null;
  goldenBoostUntil: number | null;
  lastSparkAt: number | null;
  revealedClues: LiteClueItem[];
}

export interface LiteProgression {
  stage: number;
  labelUz: string;
  labelRu: string;
  friendsCount: number;
  directFriendsCount: number;
  networkFriendsCount: number;
  answeredCount: number;
  averageScore: number;
  averagePercent: number;
  nextMilestone: number;
  snowEnabled: boolean;
  starUnlocked: boolean;
  bonfireUnlocked: boolean;
  danceUnlocked: boolean;
}

export interface LiteStateResponse {
  ok: true;
  botUsername: string;
  serverTime: string;
  opensAt: string;
  isMidnightUnlocked: boolean;
  profile: LiteUserProfile;
  referredBy: { tgId: number; name: string } | null;
  progression: LiteProgression;
  friends: LiteFriendItem[];
  letters: LiteLetterItem[];
  wordDistribution: Array<{ label: string; count: number; percentage: number }>;
  totalWordVotes: number;
  operations: LiteOperationItem[];
  pointsAwarded?: number;
}

export interface LitePublicQuiz {
  ownerTgId: number;
  ownerName: string;
  countryCode: string;
  deckSeed: number;
  questionCount: number;
  answers: number[];
  customOptions?: Record<string, string>;
  alreadyAnswered: boolean;
  previousScore: number | null;
  previousTotal: number | null;
}

export interface LiteGlobalLeaderboardEntry {
  tgId: number;
  name: string;
  countryCode: string;
  directCount: number;
  networkCount: number;
  totalFriends: number;
  points: number;
  stage: number;
}

export interface LiteSantaGroup {
  groupId: string;
  inviteCode: string;
  title: string;
  budgetHint: string | null;
  isOwner: boolean;
  status: "open" | "drawn";
  members: Array<{ userId: string; name: string }>;
  myAssignedRecipient: { userId: string; name: string } | null;
  qa: Array<{
    id: string;
    incoming: boolean;
    targetRole: "giver" | "recipient";
    text: string;
    createdAt: string;
  }>;
}

async function jsonFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has("content-type") && init.body) {
    headers.set("content-type", "application/json");
  }
  if (sessionJwt) {
    headers.set("authorization", `Bearer ${sessionJwt}`);
  }
  const initData = getTelegramWebApp()?.initData;
  if (initData) {
    headers.set("x-telegram-init-data", initData);
  }

  const base = getApiBaseUrl();
  const res = await fetch(`${base}${path}`, {
    ...init,
    headers,
  });

  const freshToken = res.headers.get("x-session-token");
  if (freshToken) {
    sessionJwt = freshToken;
  }

  const contentType = res.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new Error(`Backend JSON qaytarmadi (HTTP ${res.status})`);
  }

  const data = (await res.json()) as T & { message?: string; error?: string };
  if (!res.ok) {
    throw new Error(data.message ?? data.error ?? `HTTP ${res.status}`);
  }
  return data;
}

export const liteApi = {
  getState: () => jsonFetch<LiteStateResponse>("/api/state"),

  updateProfile: (patch: {
    name?: string;
    lang?: Language;
    onboarded?: boolean;
    countryCode?: string;
    countryLabel?: string;
    countryFlag?: string;
    phone?: string;
  }) =>
    jsonFetch<LiteStateResponse>("/api/profile", {
      method: "PATCH",
      body: JSON.stringify(patch),
    }),

  updateTree: (patch: {
    activeTree?: string;
    activePresetId?: string;
    placedOrnaments?: string[];
  }) =>
    jsonFetch<LiteStateResponse>("/api/tree", {
      method: "PATCH",
      body: JSON.stringify(patch),
    }),

  saveQuiz: (patch: {
    deckSeed?: number;
    questionCount?: number;
    myAnswers?: number[];
    customOptions?: Record<string, string>;
    selfWordId?: number;
    markSaved?: boolean;
  }) =>
    jsonFetch<LiteStateResponse>("/api/quiz", {
      method: "POST",
      body: JSON.stringify(patch),
    }),

  getPublicQuiz: (ownerTgId: number, refParam?: string) =>
    jsonFetch<{ ok: true; quiz: LitePublicQuiz }>(
      `/api/quiz/${ownerTgId}${refParam ? `?ref=${encodeURIComponent(refParam)}` : ""}`,
    ),

  recordReferralVisit: (payload: { refParam?: string; inviterTgId?: number; inviterName?: string }) =>
    jsonFetch<{ ok: true; recorded: boolean; isNew?: boolean; inviterTotalCount?: number }>(
      "/api/referral/visit",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
    ),

  submitGuess: (
    ownerTgId: number,
    payload: {
      answers: number[];
      wordId?: number;
      refParam?: string;
      friendName?: string;
      countryCode?: string;
      phone?: string;
    },
  ) =>
    jsonFetch<{
      ok: true;
      score: number;
      maxScore: number;
      percent: number;
      isNew: boolean;
      newlyAnswered: boolean;
      scoreImproved: boolean;
      friendPointsAwarded: number;
      inviterTotalCount: number;
      state: LiteStateResponse;
    }>(`/api/quiz/${ownerTgId}/guess`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  createLetter: (payload: {
    toTgId?: number;
    text: string;
    hintType: "anonymous" | "emoji" | "initial" | "named";
    hintText?: string;
    isSelfNote?: boolean;
  }) =>
    jsonFetch<{
      ok: true;
      capsuleId: string;
      isSelfNote: boolean;
      senderPointsAwarded: number;
      state: LiteStateResponse;
    }>("/api/letters", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  guessLetter: (capsuleId: string, candidateTgId: number) =>
    jsonFetch<{
      ok: true;
      correct: boolean;
      attemptsLeft: number;
      revealedName: string | null;
      state: LiteStateResponse;
    }>(`/api/letters/${encodeURIComponent(capsuleId)}/guess-who`, {
      method: "POST",
      body: JSON.stringify({ candidateTgId }),
    }),

  replyLetter: (capsuleId: string, text: string) =>
    jsonFetch<{ ok: true; replyText: string; state: LiteStateResponse }>(
      `/api/letters/${encodeURIComponent(capsuleId)}/reply`,
      {
        method: "POST",
        body: JSON.stringify({ text }),
      },
    ),

  claimHourlyGift: () =>
    jsonFetch<{
      ok: boolean;
      pointsEarned: number;
      cooldownLeftMs: number;
      unlockedClue: LiteClueItem | null;
      state: LiteStateResponse;
    }>("/api/hourly-gift", { method: "POST" }),

  triggerSpark: () =>
    jsonFetch<{
      ok: true;
      pointsEarned: number;
      cooldownLeftMs: number;
      state: LiteStateResponse;
    }>("/api/spark", { method: "POST" }),

  recordCardCreated: (recipientLabel: string, count = 1) =>
    jsonFetch<{ ok: true; pointsEarned: number; state: LiteStateResponse }>("/api/card-event", {
      method: "POST",
      body: JSON.stringify({ recipientLabel, count }),
    }),

  getLeaderboards: () =>
    jsonFetch<{ ok: true; entries: LiteGlobalLeaderboardEntry[] }>("/api/leaderboards"),

  createSantaGroup: (payload: { title: string; budgetHint?: string }) =>
    jsonFetch<{ ok: true; group: LiteSantaGroup }>("/api/santa/groups", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getSantaGroup: (code: string) =>
    jsonFetch<{ ok: true; group: LiteSantaGroup }>(
      `/api/santa/groups/${encodeURIComponent(code.trim().toUpperCase())}`,
    ),

  joinSantaGroup: (code: string) =>
    jsonFetch<{ ok: true; group: LiteSantaGroup }>(
      `/api/santa/groups/${encodeURIComponent(code.trim().toUpperCase())}/join`,
      { method: "POST" },
    ),

  drawSantaGroup: (code: string) =>
    jsonFetch<{ ok: true; group: LiteSantaGroup }>(
      `/api/santa/groups/${encodeURIComponent(code.trim().toUpperCase())}/draw`,
      { method: "POST" },
    ),

  postSantaQa: (code: string, text: string, targetRole: "giver" | "recipient") =>
    jsonFetch<{ ok: true; group: LiteSantaGroup }>(
      `/api/santa/groups/${encodeURIComponent(code.trim().toUpperCase())}/qa`,
      {
        method: "POST",
        body: JSON.stringify({ text, targetRole }),
      },
    ),
};
