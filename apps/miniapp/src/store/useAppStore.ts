import { create } from "zustand";
import type {
  BootstrapResponse,
  CircleStateResponse,
  EyesResultResponse,
  InboxResponse,
  Language,
} from "@sa/contracts";
import { LOCAL_WORDS } from "../data/catalog";
import {
  DEFAULT_BOT_USERNAME,
  liteApi,
  type LiteOperationItem,
  type LitePublicQuiz,
  type LiteStateResponse,
} from "../lib/api";
import { generateViralDeck, pickFreshDeckSeed } from "../data/questionBank";
import {
  countryCodeToIdx,
  decodeReferralPayload,
  decodeSyncPayload,
  encodeReferralPayload,
  generateDefaultAnswers,
  normalizeDeckSeed,
  randomDeckSeed,
  type ReferralPayload,
} from "../lib/referralCodec";

import { computeWordDistribution, type FriendMetaInfo } from "../lib/stats";
import { getStartParam, getTelegramWebApp } from "../lib/telegram";
import type { MidnightKeyManifest } from "../lib/midnightCrypto";

const SEEN_QUESTIONS_STORAGE_KEY = "sa_seen_question_ids_v1";
const MAX_RECENT_QUESTION_IDS = 360;

function loadRecentQuestionIds(): number[] {
  try {
    if (typeof window === "undefined") return [];
    const raw = window.localStorage.getItem(SEEN_QUESTIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is number => typeof x === "number" && Number.isFinite(x))
      : [];
  } catch {
    return [];
  }
}

const recentShuffledQuestionIds: number[] = loadRecentQuestionIds();

function rememberDeckQuestions(seed: number, count: number): Set<number> {
  const unique = new Set<number>(recentShuffledQuestionIds);
  for (const q of generateViralDeck(normalizeDeckSeed(seed), count)) {
    unique.delete(q.id);
    unique.add(q.id);
  }
  const trimmed = Array.from(unique).slice(-MAX_RECENT_QUESTION_IDS);
  recentShuffledQuestionIds.splice(0, recentShuffledQuestionIds.length, ...trimmed);
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SEEN_QUESTIONS_STORAGE_KEY, JSON.stringify(trimmed));
    }
  } catch {
    // Ignore storage errors
  }
  return new Set<number>(trimmed);
}

export type MainTab = "archa" | "letters" | "quiz" | "studio";
export type QuizSubMode = "eyes" | "create" | "friend";
export type SecondaryHub = "none" | "leaderboards" | "play" | "shop";
export type ActiveModal = "none" | "mailbox" | "channel" | "share" | "swap_questions";

export interface RevealedClue {
  id: string;
  capsuleId: string;
  textUz: string;
  textRu: string;
  unlockedAt: number;
}

export interface StylePreset {
  id: string;
  emoji: string;
  nameUz: string;
  nameRu: string;
  minFriends: number;
  ornaments: string[];
}

export interface StoredRealFriend {
  id: string;
  name: string;
  username: string;
  avatarColor: string;
  score: number;
  maxScore: number;
  answered: boolean;
  invitedCount: number;
  wordLabel: string;
  countryCode?: string;
  phone?: string;
  joinedAt: string;
}

export interface StoredRealLetter {
  capsuleId: string;
  hintType: "anonymous" | "emoji" | "initial" | "named";
  hintText: string | null;
  senderDisplay: string | null;
  isSelfNote?: boolean;
  guessAttemptsLeft?: number;
  guessedCorrectly?: boolean;
  text: string | null;
  replyText: string | null;
  createdAt: string;
}

export const STYLE_PRESETS: StylePreset[] = [
  { id: "natural", emoji: "🌱", nameUz: "Tabiiy", nameRu: "Обычная", minFriends: 0, ornaments: [] },
  { id: "classic", emoji: "🎄", nameUz: "Klassik", nameRu: "Классика", minFriends: 0, ornaments: ["red_ball", "gold_ball", "candle"] },
  { id: "frost", emoji: "❄️", nameUz: "Muzli", nameRu: "Морозная", minFriends: 0, ornaments: ["blue_ball", "snowflake", "candle"] },
  { id: "candy", emoji: "🍬", nameUz: "Shirinlik", nameRu: "Сладкая", minFriends: 3, ornaments: ["candy", "bow", "bell", "red_ball"] },
  { id: "royal", emoji: "👑", nameUz: "Shohona", nameRu: "Королевская", minFriends: 5, ornaments: ["crown", "gold_ball", "bell", "candle", "bear", "cookie"] },
];

const RETENTION_STORAGE_KEY = "sa_retention_v4";
export const HOURLY_COOLDOWN_MS = 60 * 60 * 1000;

const FRIEND_COLORS = [
  "#F5C451",
  "#38BDF8",
  "#34D399",
  "#FB7185",
  "#A78BFA",
  "#F472B6",
  "#2DD4BF",
  "#FBBF24",
  "#60A5FA",
  "#4ADE80",
];

// Used strictly when the user opens the optional non-destructive stage preview tester
const PREVIEW_FRIEND_NAMES = [
  { name: "Madina", username: "madina", color: "#F5C451", word: "Samimiy", score: 7, cc: "UZ" },
  { name: "Sardor", username: "sardor_uz", color: "#38BDF8", word: "Hazilkash", score: 6, cc: "UZ" },
  { name: "Nilufar", username: "nilufar", color: "#34D399", word: "Mehribon", score: 8, cc: "UZ" },
  { name: "Jasur", username: "jasur", color: "#FB7185", word: "Ishonchli", score: 6, cc: "KZ" },
  { name: "Bobur", username: "bobur", color: "#A78BFA", word: "Ijodkor", score: 5, cc: "UZ" },
  { name: "Kamola", username: "kamola", color: "#F472B6", word: "Quvnoq", score: 7, cc: "KG" },
  { name: "Diyor", username: "diyor_t", color: "#2DD4BF", word: "Jasur", score: 6, cc: "UZ" },
  { name: "Malika", username: "malika", color: "#FBBF24", word: "Nozik", score: 7, cc: "TJ" },
  { name: "Aziz", username: "aziz_k", color: "#60A5FA", word: "Zamonaviy", score: 5, cc: "UZ" },
  { name: "Shahzod", username: "shahzod", color: "#4ADE80", word: "G'ayratli", score: 7, cc: "KZ" },
  { name: "Zarina", username: "zarina", color: "#C084FC", word: "Dono", score: 6, cc: "TJ" },
  { name: "Otabek", username: "otabek", color: "#FB923C", word: "Sadoqatli", score: 6, cc: "UZ" },
  { name: "Munisa", username: "munisa", color: "#22D3EE", word: "Pozitiv", score: 8, cc: "UZ" },
  { name: "Temur", username: "temur", color: "#E879F9", word: "Chaqqon", score: 5, cc: "KG" },
  { name: "Sevara", username: "sevara", color: "#F87171", word: "Talantli", score: 7, cc: "UZ" },
  { name: "Alisher", username: "alisher", color: "#FACC15", word: "Yetakchi", score: 6, cc: "UZ" },
  { name: "Umid", username: "umid", color: "#34D399", word: "Halol", score: 7, cc: "KZ" },
];

export function isValidDisplayName(name: string): boolean {
  const clean = name.trim();
  return clean.length >= 2 && clean !== "Mehmon";
}

function resizeAnswers(existing: number[], seed: number, count: number): number[] {
  const safeCount = Math.max(5, Math.min(30, Math.round(count)));
  if (existing.length === safeCount) return existing;
  if (existing.length > safeCount) return existing.slice(0, safeCount);
  const fill = generateDefaultAnswers(seed, safeCount);
  return [...existing, ...fill.slice(existing.length, safeCount)];
}

function sanitizeCustomOptions(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const idx = Number(k);
    if (!Number.isInteger(idx) || idx < 0 || idx >= 30 || typeof v !== "string") continue;
    const clean = v.trim().slice(0, 48);
    if (clean) out[String(idx)] = clean;
  }
  return out;
}

export function buildPreviewSlots(count: number): {
  slots: CircleStateResponse["slots"];
  metaMap: Record<string, FriendMetaInfo>;
} {
  const metaMap: Record<string, FriendMetaInfo> = {};
  const slots = Array.from({ length: count }, (_, i) => {
    const f = PREVIEW_FRIEND_NAMES[i % PREVIEW_FRIEND_NAMES.length]!;
    const id = `preview_${i + 1}`;
    metaMap[id] = { countryCode: f.cc, maxScore: 8, answered: true, invitedCount: 0 };
    return {
      slotIndex: i,
      filled: true,
      userId: id,
      name: i >= PREVIEW_FRIEND_NAMES.length ? `${f.name} ${i + 1}` : f.name,
      username: f.username,
      avatarColor: f.color,
      score: f.score,
      wordLabel: f.word,
      joinedAt: new Date().toISOString(),
    };
  });
  return { slots, metaMap };
}

function realFriendsToSlots(friends: StoredRealFriend[]): {
  slots: CircleStateResponse["slots"];
  metaMap: Record<string, FriendMetaInfo>;
} {
  const metaMap: Record<string, FriendMetaInfo> = {};
  const slots = friends.map((f, i) => {
    metaMap[f.id] = {
      ...(f.countryCode ? { countryCode: f.countryCode } : {}),
      ...(f.phone ? { phone: f.phone } : {}),
      maxScore: f.maxScore || 8,
      answered: f.answered !== false,
      invitedCount: f.invitedCount ?? 0,
    };
    return {
      slotIndex: i,
      filled: true,
      userId: f.id,
      name: f.name,
      username: f.username,
      avatarColor: f.avatarColor,
      score: f.answered !== false ? f.score : 0,
      wordLabel: f.wordLabel,
      joinedAt: f.joinedAt,
    };
  });
  return { slots, metaMap };
}

function realLettersToInbox(letters: StoredRealLetter[], isUnlocked: boolean): InboxResponse {
  return {
    opensAt: "2026-12-31T19:00:00.000Z",
    isMidnightUnlocked: isUnlocked,
    items: letters.map((l) => ({
      capsuleId: l.capsuleId,
      hintType: l.hintType,
      hintText: l.hintText,
      senderDisplay: l.senderDisplay,
      status: isUnlocked ? "unlocked" : "sealed",
      deliverAt: "2026-12-31T19:00:00.000Z",
      guessAttemptsLeft: l.guessAttemptsLeft ?? 2,
      guessedCorrectly: Boolean(l.guessedCorrectly),
      text: isUnlocked ? l.text : null,
      replyText: l.replyText,
      createdAt: l.createdAt,
    })),
    totalCount: letters.length,
  };
}

export function getProgressionLabel(stage: number, lang: Language = "uz"): string {
  const labelsUz = ["Nihol Archa", "O'sayotgan Archa", "Bezakli Archa", "Shohona Archa", "Bayram Xorovodi"];
  const labelsRu = ["Молодая ёлочка", "Растущая ёлка", "Нарядная ёлка", "Королевская ёлка", "Праздничный хоровод"];
  const idx = Math.max(0, Math.min(4, Math.floor(stage)));
  return (lang === "ru" ? labelsRu[idx] : labelsUz[idx]) ?? labelsUz[0]!;
}

export function computeProgression(
  directCount: number,
  networkCount = 0,
  lang: Language = "uz",
): CircleStateResponse["progression"] {
  const direct = Math.max(0, Math.floor(directCount));
  const net = Math.max(0, Math.floor(networkCount));
  const count = direct + net;
  const stage = count >= 15 ? 4 : count >= 10 ? 3 : count >= 5 ? 2 : count >= 3 ? 1 : 0;
  const nextMilestone = count < 3 ? 3 : count < 5 ? 5 : count < 10 ? 10 : count < 15 ? 15 : 20;
  return {
    stage,
    label: getProgressionLabel(stage, lang),
    friendsCount: count,
    directFriendsCount: direct,
    networkFriendsCount: net,
    nextMilestone,
    snowEnabled: true,
    starUnlocked: count >= 10,
    bonfireUnlocked: count >= 10,
    danceUnlocked: count >= 15,
  };
}

function buildEyesFromSlots(
  selfWordId: number,
  slots: CircleStateResponse["slots"],
  metaMap: Record<string, FriendMetaInfo>,
  lang: Language = "uz",
): EyesResultResponse {
  const word = LOCAL_WORDS.find((w) => w.id === selfWordId) ?? LOCAL_WORDS[0]!;
  const dist = computeWordDistribution(slots, metaMap);
  return {
    unlocked: dist.totalVotes >= 1,
    requiredFriends: 3,
    currentFriends: dist.totalVotes,
    selfWord: { id: word.id, label: lang === "ru" ? word.labelRu : word.labelUz },
    topFriendWord: dist.topWord ? { id: 0, label: dist.topWord } : null,
    distribution: dist.bars.map((b, i) => ({
      wordId: i + 1,
      label: b.label,
      count: b.count,
      percentage: b.percentage,
    })),
    totalVotes: dist.totalVotes,
  };
}

interface PersistedState {
  onboarded: boolean;
  userName: string;
  countryCode: string;
  countryLabel: string;
  countryFlag: string;
  phone: string;
  activeTree: string;
  selfWordId: number;
  tgId: number;
  deckSeed: number;
  questionCount: number;
  myAnswers: number[];
  customOptions: Record<string, string>;
  activePresetId: string;
  points: number;
  streak: number;
  lastHourlyClaimAt: number | null;
  goldenBoostUntil: number | null;
  lastSparkAt: number | null;
  revealedClues: RevealedClue[];
  placedOrnaments: string[];
  realFriends: StoredRealFriend[];
  realLetters: StoredRealLetter[];
  operations: LiteOperationItem[];
}

function makeFreshPersisted(): PersistedState {
  const tgUser = getTelegramWebApp()?.initDataUnsafe?.user;
  const fallbackSeed = tgUser?.id ? normalizeDeckSeed(tgUser.id) : randomDeckSeed();
  return {
    onboarded: false,
    userName: "",
    countryCode: "UZ",
    countryLabel: "O'zbekiston",
    countryFlag: "🇺🇿",
    phone: "",
    activeTree: "classic",
    selfWordId: 1,
    tgId: tgUser?.id ?? 0,
    deckSeed: fallbackSeed,
    questionCount: 8,
    myAnswers: generateDefaultAnswers(fallbackSeed, 8),
    customOptions: {},
    activePresetId: "natural",
    points: 0,
    streak: 1,
    lastHourlyClaimAt: null,
    goldenBoostUntil: null,
    lastSparkAt: null,
    revealedClues: [],
    placedOrnaments: [],
    realFriends: [],
    realLetters: [],
    operations: [],
  };
}

function loadPersisted(): PersistedState {
  const fresh = makeFreshPersisted();
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(RETENTION_STORAGE_KEY) : null;
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const savedName = (parsed.userName || "").trim();
      const hasValidName = isValidDisplayName(savedName);
      const seed = typeof parsed.deckSeed === "number" ? parsed.deckSeed : fresh.deckSeed;
      const qCount =
        typeof parsed.questionCount === "number" && parsed.questionCount >= 5 && parsed.questionCount <= 30
          ? Math.round(parsed.questionCount)
          : 8;
      const rawAnswers = Array.isArray(parsed.myAnswers) ? parsed.myAnswers : generateDefaultAnswers(seed, qCount);
      const normalizedFriends: StoredRealFriend[] = Array.isArray(parsed.realFriends)
        ? parsed.realFriends.map((f) => ({
            ...f,
            answered: typeof f.answered === "boolean" ? f.answered : Boolean(f.score > 0),
            invitedCount: typeof f.invitedCount === "number" ? f.invitedCount : 0,
          }))
        : [];
      return {
        onboarded: Boolean(parsed.onboarded) && hasValidName,
        userName: savedName,
        countryCode: parsed.countryCode || "UZ",
        countryLabel: parsed.countryLabel || "O'zbekiston",
        countryFlag: parsed.countryFlag || "🇺🇿",
        phone: typeof parsed.phone === "string" ? parsed.phone.slice(0, 20) : "",
        activeTree: parsed.activeTree || "classic",
        selfWordId: typeof parsed.selfWordId === "number" ? parsed.selfWordId : 1,
        tgId: fresh.tgId || parsed.tgId || 0,
        deckSeed: seed,
        questionCount: qCount,
        myAnswers: resizeAnswers(rawAnswers, seed, qCount),
        customOptions: sanitizeCustomOptions(parsed.customOptions),
        activePresetId: parsed.activePresetId || "natural",
        points: typeof parsed.points === "number" ? parsed.points : 0,
        streak: typeof parsed.streak === "number" ? parsed.streak : 1,
        lastHourlyClaimAt: parsed.lastHourlyClaimAt ?? null,
        goldenBoostUntil: parsed.goldenBoostUntil ?? null,
        lastSparkAt: parsed.lastSparkAt ?? null,
        revealedClues: Array.isArray(parsed.revealedClues) ? parsed.revealedClues : [],
        placedOrnaments: Array.isArray(parsed.placedOrnaments) ? parsed.placedOrnaments : [],
        realFriends: normalizedFriends,
        realLetters: Array.isArray(parsed.realLetters) ? parsed.realLetters : [],
        operations: Array.isArray(parsed.operations) ? parsed.operations : [],
      };
    }
  } catch {
    // Ignore storage errors
  }
  return fresh;
}

function savePersisted(s: PersistedState): void {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(RETENTION_STORAGE_KEY, JSON.stringify(s));
    }
  } catch {
    // Ignore storage errors
  }
}

const CLUE_POOL: Array<{ textUz: string; textRu: string }> = [
  {
    textUz: "Bu maktub egasi yaqinda bayram archangizga tashrif buyurgan",
    textRu: "Автор этого письма недавно заходил на вашу ёлку",
  },
  {
    textUz: "Maktub 2027-yil 1-yanvar soat 00:00 da to'liq ochiladi",
    textRu: "Письмо полностью откроется 1 января 2027 года в 00:00",
  },
];

function appendLocalOp(
  list: LiteOperationItem[],
  type: string,
  titleUz: string,
  titleRu: string,
  deltaPoints: number,
  balanceAfter: number,
): LiteOperationItem[] {
  const item: LiteOperationItem = {
    id: `loc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    type,
    titleUz,
    titleRu,
    deltaPoints,
    balanceAfter,
    createdAt: new Date().toISOString(),
  };
  return [item, ...list].slice(0, 80);
}

export interface ReferralGuessSubmitResult {
  mode: "live" | "offline";
  score: number;
  max: number;
  percent: number;
  friendPointsAwarded: number;
  inviterTotalCount?: number;
  error?: string;
}

interface AppState {
  botUsername: string;
  backendMode: "live" | "offline";
  lastSyncedAt: number | null;
  syncing: boolean;
  lang: Language;
  activeTab: MainTab;
  preferredQuizSubMode: QuizSubMode;
  activeHub: SecondaryHub;
  activeModal: ActiveModal;
  soundEnabled: boolean;
  questionCount: number;
  isDemoMode: boolean;
  loading: boolean;
  toast: string | null;
  startParam: string | null;

  onboarded: boolean;
  countryCode: string;
  countryLabel: string;
  countryFlag: string;
  phone: string;
  selfWordId: number;
  tgId: number;
  deckSeed: number;
  myAnswers: number[];
  customOptions: Record<string, string>;
  activePresetId: string;
  referralContext: ReferralPayload | null;
  remoteReferralQuiz: LitePublicQuiz | null;
  referralFriendName: string;
  letterTarget: { tgId: number; name?: string } | null;
  referredBy: { tgId: number; name: string } | null;
  points: number;
  streak: number;
  lastHourlyClaimAt: number | null;
  goldenBoostUntil: number | null;
  lastSparkAt: number | null;
  revealedClues: RevealedClue[];
  placedOrnaments: string[];
  operations: LiteOperationItem[];

  realFriends: StoredRealFriend[];
  friendMetaMap: Record<string, FriendMetaInfo>;
  realLetters: StoredRealLetter[];
  /** Non-destructive in-memory preview stage count (null = showing real stats). */
  previewFriendsCount: number | null;

  bootstrap: BootstrapResponse;
  circle: CircleStateResponse;
  inbox: InboxResponse;
  eyes: EyesResultResponse;
  myQuizId: string | null;
  midnightManifest: MidnightKeyManifest | null;

  applyLiteState: (state: LiteStateResponse) => void;
  setLang: (lang: Language) => void;
  setActiveTab: (tab: MainTab) => void;
  setPreferredQuizSubMode: (mode: QuizSubMode) => void;
  setActiveHub: (hub: SecondaryHub) => void;
  setActiveModal: (modal: ActiveModal) => void;
  toggleSound: () => void;
  setQuestionCount: (count: number) => void;
  setSelfWordId: (wordId: number) => void;
  showToast: (msg: string) => void;
  initApp: () => Promise<void>;
  refreshState: (silent?: boolean) => Promise<void>;
  clearReferralContext: () => void;
  clearLetterTarget: () => void;
  selectTreeSkin: (slug: string) => Promise<void>;
  completeOnboarding: (
    name: string,
    countryCode: string,
    countryLabel: string,
    countryFlag: string,
    phone?: string,
    startIn?: "archa" | "quiz_create",
  ) => void;
  reopenOnboarding: () => void;
  resetProfile: () => void;
  applyStylePreset: (presetId: string) => void;
  toggleOrnament: (ornamentId: string) => void;
  setMyAnswer: (questionIndex: number, optIndex: number) => void;
  setCustomOption: (questionIndex: number, text: string) => void;
  randomizeMyQuiz: () => void;
  saveMyQuiz: () => Promise<boolean>;
  submitReferralGuess: (
    answersByIndex: number[],
    wordId: number,
    fallbackScore: number,
    fallbackMax: number,
  ) => Promise<ReferralGuessSubmitResult>;
  getMyReferralUrl: () => string;
  getMyLetterUrl: () => string;
  setPreviewFriendsCount: (count: number | null) => void;
  recordRealFriendLocal: (entry: {
    name: string;
    wordLabel: string;
    score: number;
    maxScore?: number;
    countryCode?: string;
    phone?: string;
  }) => void;
  sendLetter: (payload: {
    text: string;
    hintType: "anonymous" | "emoji" | "initial" | "named";
    hintText?: string;
    isSelfNote?: boolean;
  }) => Promise<{ ok: boolean; isSelf: boolean; pointsEarned: number }>;
  guessWhoLetter: (
    capsuleId: string,
    candidateUserId: string,
    candidateName: string,
  ) => Promise<void>;
  replyLetter: (capsuleId: string, replyText: string) => Promise<void>;
  setDemoMidnightUnlocked: (manifest: MidnightKeyManifest) => void;
  claimHourlyGift: () => Promise<{ ok: boolean; pointsEarned: number; unlockedClue: RevealedClue | null }>;
  triggerTreeSpark: () => Promise<{ pointsEarned: number }>;
  trackCardCreated: (recipientLabel: string, count?: number) => void;
}

const initialPersisted = loadPersisted();
const initialBuilt = realFriendsToSlots(initialPersisted.realFriends);
const initialProg = computeProgression(initialPersisted.realFriends.length, 0, "uz");

function buildDefaultBootstrap(p: PersistedState): BootstrapResponse {
  const prog = computeProgression(p.realFriends.length, 0, "uz");
  return {
    profile: {
      uid: String(p.tgId || 0),
      tgId: p.tgId || 0,
      name: p.userName || "Mehmon",
      username: "",
      lang: "uz",
      region: p.countryLabel,
      activeTree: p.activeTree || "classic",
      isPremium: false,
    },
    circle: {
      stage: prog.stage,
      arch: p.activeTree || "classic",
      friendsCount: prog.friendsCount,
      directFriendsCount: prog.directFriendsCount,
      networkFriendsCount: prog.networkFriendsCount,
      nextMilestone: prog.nextMilestone,
      snowEnabled: true,
      starUnlocked: prog.starUnlocked,
      bonfireUnlocked: prog.bonfireUnlocked,
      danceUnlocked: prog.danceUnlocked,
    },
    campaign: {
      id: 2027,
      phase: "open",
      opensAt: "2026-12-31T19:00:00.000Z",
      yearSummaryAt: "2026-12-27T19:00:00.000Z",
    },
    flags: {
      degradationLevel: "L0",
      greetings: true,
      teams: true,
      santa: true,
      pair: true,
      groups: true,
      shop: true,
    },
    limits: {
      lettersPerDayRemaining: 20,
      notificationsRemaining: 3,
    },
    unreadLettersCount: p.realLetters.length,
    hasQuiz: true,
    serverTime: new Date().toISOString(),
    etag: '"local"',
  };
}

function persistCurrent(get: () => AppState): void {
  const s = get();
  savePersisted({
    onboarded: s.onboarded,
    userName: s.bootstrap.profile.name,
    countryCode: s.countryCode,
    countryLabel: s.countryLabel,
    countryFlag: s.countryFlag,
    phone: s.phone,
    activeTree: s.circle.archType,
    selfWordId: s.selfWordId,
    tgId: s.tgId,
    deckSeed: s.deckSeed,
    questionCount: s.questionCount,
    myAnswers: s.myAnswers,
    customOptions: s.customOptions,
    activePresetId: s.activePresetId,
    points: s.points,
    streak: s.streak,
    lastHourlyClaimAt: s.lastHourlyClaimAt,
    goldenBoostUntil: s.goldenBoostUntil,
    lastSparkAt: s.lastSparkAt,
    revealedClues: s.revealedClues,
    placedOrnaments: s.placedOrnaments,
    realFriends: s.realFriends,
    realLetters: s.realLetters,
    operations: s.operations,
  });
}

let lastVisitedInviterKey: string | null = null;

export const useAppStore = create<AppState>((set, get) => ({
  botUsername: DEFAULT_BOT_USERNAME,
  backendMode: "offline",
  lastSyncedAt: null,
  syncing: false,
  lang: "uz",
  activeTab: "archa",
  preferredQuizSubMode: "eyes",
  activeHub: "none",
  activeModal: "none",
  soundEnabled: true,
  questionCount: initialPersisted.questionCount,
  isDemoMode: true,
  loading: true,
  toast: null,
  startParam: getStartParam(),

  onboarded: initialPersisted.onboarded,
  countryCode: initialPersisted.countryCode,
  countryLabel: initialPersisted.countryLabel,
  countryFlag: initialPersisted.countryFlag,
  phone: initialPersisted.phone,
  selfWordId: initialPersisted.selfWordId,
  tgId: initialPersisted.tgId,
  deckSeed: initialPersisted.deckSeed,
  myAnswers: initialPersisted.myAnswers,
  customOptions: initialPersisted.customOptions,
  activePresetId: initialPersisted.activePresetId,
  referralContext: null,
  remoteReferralQuiz: null,
  referralFriendName: "Do'stingiz",
  letterTarget: null,
  referredBy: null,
  points: initialPersisted.points,
  streak: initialPersisted.streak,
  lastHourlyClaimAt: initialPersisted.lastHourlyClaimAt,
  goldenBoostUntil: initialPersisted.goldenBoostUntil,
  lastSparkAt: initialPersisted.lastSparkAt,
  revealedClues: initialPersisted.revealedClues,
  placedOrnaments: initialPersisted.placedOrnaments,
  operations: initialPersisted.operations,

  realFriends: initialPersisted.realFriends,
  friendMetaMap: initialBuilt.metaMap,
  realLetters: initialPersisted.realLetters,
  previewFriendsCount: null,

  bootstrap: buildDefaultBootstrap(initialPersisted),
  circle: {
    ownerId: String(initialPersisted.tgId || 0),
    ownerName: initialPersisted.userName || "Mehmon",
    archType: initialPersisted.activeTree || "classic",
    progression: initialProg,
    slots: initialBuilt.slots,
    inviteLink: `https://t.me/${DEFAULT_BOT_USERNAME}`,
    etag: '"local"',
  },
  inbox: realLettersToInbox(initialPersisted.realLetters, false),
  eyes: buildEyesFromSlots(initialPersisted.selfWordId, initialBuilt.slots, initialBuilt.metaMap, "uz"),
  myQuizId: null,
  midnightManifest: null,

  applyLiteState: (state) => {
    const lang = state.profile.lang === "ru" ? "ru" : "uz";
    const botUsername = (state.botUsername || DEFAULT_BOT_USERNAME).replace(/^@/, "");
    const mappedFriends: StoredRealFriend[] = state.friends.map((f, i) => {
      const matchedWord = f.wordId ? LOCAL_WORDS.find((w) => w.id === f.wordId) : undefined;
      const wordLabel = matchedWord
        ? lang === "ru"
          ? matchedWord.labelRu
          : matchedWord.labelUz
        : (f.wordLabel ?? "Do'st");
      return {
        id: String(f.tgId),
        name: f.name || "Do'st",
        username: f.username ?? f.name.toLowerCase().replace(/\s+/g, "_"),
        avatarColor: FRIEND_COLORS[i % FRIEND_COLORS.length]!,
        score: f.answered ? Math.max(0, f.score) : 0,
        maxScore: Math.max(1, f.total || 8),
        answered: Boolean(f.answered),
        invitedCount: Math.max(0, f.invitedCount ?? 0),
        wordLabel,
        ...(f.countryCode ? { countryCode: f.countryCode } : {}),
        ...(f.phone ? { phone: f.phone } : {}),
        joinedAt: f.joinedAt,
      };
    });
    const { slots, metaMap } = realFriendsToSlots(mappedFriends);
    const p = state.progression;
    const prog: CircleStateResponse["progression"] = {
      stage: p.stage,
      label: lang === "ru" ? p.labelRu : p.labelUz,
      friendsCount: p.friendsCount,
      directFriendsCount: p.directFriendsCount,
      networkFriendsCount: p.networkFriendsCount,
      nextMilestone: p.nextMilestone,
      snowEnabled: p.snowEnabled,
      starUnlocked: p.starUnlocked,
      bonfireUnlocked: p.bonfireUnlocked,
      danceUnlocked: p.danceUnlocked,
    };

    const mappedLetters: StoredRealLetter[] = state.letters.map((l) => ({
      capsuleId: l.capsuleId,
      hintType: l.hintType,
      hintText: l.hintText,
      senderDisplay: l.senderDisplay,
      isSelfNote: l.isSelfNote,
      guessAttemptsLeft: l.guessAttemptsLeft,
      guessedCorrectly: l.guessedCorrectly,
      text: l.text,
      replyText: l.replyText,
      createdAt: l.createdAt,
    }));

    const selfWordObj = LOCAL_WORDS.find((w) => w.id === state.profile.selfWordId) ?? LOCAL_WORDS[0]!;
    const eyes: EyesResultResponse = {
      unlocked: state.totalWordVotes >= 1,
      requiredFriends: 3,
      currentFriends: state.totalWordVotes,
      selfWord: { id: selfWordObj.id, label: lang === "ru" ? selfWordObj.labelRu : selfWordObj.labelUz },
      topFriendWord: state.wordDistribution[0]
        ? { id: 1, label: state.wordDistribution[0].label }
        : null,
      distribution: state.wordDistribution.map((d, i) => ({
        wordId: i + 1,
        label: d.label,
        count: d.count,
        percentage: d.percentage,
      })),
      totalVotes: state.totalWordVotes,
    };

    const qCount = Math.max(5, Math.min(30, state.profile.questionCount || 8));
    const answers = resizeAnswers(state.profile.myAnswers ?? [], state.profile.deckSeed, qCount);
    const serverOnboarded = Boolean(state.profile.onboarded) && isValidDisplayName(state.profile.name);

    set((cur) => ({
      botUsername,
      backendMode: "live",
      isDemoMode: false,
      lastSyncedAt: Date.now(),
      syncing: false,
      loading: false,
      lang,
      tgId: state.profile.tgId,
      onboarded: serverOnboarded || (cur.onboarded && cur.tgId === state.profile.tgId && isValidDisplayName(cur.bootstrap.profile.name)),
      countryCode: state.profile.countryCode || "UZ",
      countryLabel: state.profile.countryLabel || "O'zbekiston",
      countryFlag: state.profile.countryFlag || "🇺🇿",
      phone: state.profile.phone ?? "",
      selfWordId: state.profile.selfWordId || 1,
      deckSeed: state.profile.deckSeed,
      questionCount: qCount,
      myAnswers: answers,
      customOptions: sanitizeCustomOptions(state.profile.customOptions),
      activePresetId: state.profile.activePresetId || "natural",
      placedOrnaments: state.profile.placedOrnaments ?? [],
      points: state.profile.points ?? 0,
      streak: state.profile.streak ?? 1,
      lastHourlyClaimAt: state.profile.lastHourlyClaimAt ?? null,
      goldenBoostUntil: state.profile.goldenBoostUntil ?? null,
      lastSparkAt: state.profile.lastSparkAt ?? null,
      revealedClues: state.profile.revealedClues ?? [],
      referredBy: state.referredBy,
      operations: state.operations ?? [],
      realFriends: mappedFriends,
      friendMetaMap: metaMap,
      realLetters: mappedLetters,
      myQuizId: String(state.profile.tgId),
      bootstrap: {
        ...cur.bootstrap,
        profile: {
          uid: String(state.profile.tgId),
          tgId: state.profile.tgId,
          name: state.profile.name || cur.bootstrap.profile.name || "Mehmon",
          username: state.profile.username ?? "",
          lang,
          region: state.profile.countryLabel || "O'zbekiston",
          activeTree: state.profile.activeTree || "classic",
          isPremium: false,
        },
        circle: {
          stage: prog.stage,
          arch: state.profile.activeTree || "classic",
          friendsCount: prog.friendsCount,
          directFriendsCount: prog.directFriendsCount,
          networkFriendsCount: prog.networkFriendsCount,
          nextMilestone: prog.nextMilestone,
          snowEnabled: prog.snowEnabled,
          starUnlocked: prog.starUnlocked,
          bonfireUnlocked: prog.bonfireUnlocked,
          danceUnlocked: prog.danceUnlocked,
        },
        unreadLettersCount: mappedLetters.length,
        hasQuiz: true,
        serverTime: state.serverTime,
        etag: `"${state.serverTime}"`,
      },
      circle: {
        ownerId: String(state.profile.tgId),
        ownerName: state.profile.name || "Mehmon",
        archType: state.profile.activeTree || "classic",
        progression: prog,
        slots,
        inviteLink: `https://t.me/${botUsername}?start=ref_${state.profile.tgId}`,
        etag: `"${state.serverTime}"`,
      },
      inbox: {
        opensAt: state.opensAt,
        isMidnightUnlocked: state.isMidnightUnlocked,
        items: state.letters,
        totalCount: state.letters.length,
      },
      eyes,
    }));
    persistCurrent(get);
  },

  setLang: (lang) => {
    set((s) => ({
      lang,
      bootstrap: { ...s.bootstrap, profile: { ...s.bootstrap.profile, lang } },
      circle: {
        ...s.circle,
        progression: computeProgression(
          s.circle.progression.directFriendsCount,
          s.circle.progression.networkFriendsCount,
          lang,
        ),
      },
    }));
    if (get().backendMode === "live") {
      liteApi.updateProfile({ lang }).then((st) => get().applyLiteState(st)).catch(() => undefined);
    }
  },

  setActiveTab: (activeTab) => set({ activeTab, activeHub: "none", activeModal: "none" }),
  setPreferredQuizSubMode: (preferredQuizSubMode) => set({ preferredQuizSubMode }),
  setActiveHub: (activeHub) => set({ activeHub, activeModal: "none" }),
  setActiveModal: (activeModal) => set({ activeModal }),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

  setQuestionCount: (count) => {
    const safe = Math.max(5, Math.min(30, Math.round(count)));
    set((s) => ({
      questionCount: safe,
      myAnswers: resizeAnswers(s.myAnswers, s.deckSeed, safe),
    }));
    persistCurrent(get);
    if (get().backendMode === "live") {
      const s = get();
      liteApi
        .saveQuiz({ questionCount: s.questionCount, myAnswers: s.myAnswers, markSaved: false })
        .then((st) => get().applyLiteState(st))
        .catch(() => undefined);
    }
  },

  setSelfWordId: (selfWordId) => {
    const word = LOCAL_WORDS.find((w) => w.id === selfWordId) ?? LOCAL_WORDS[0]!;
    set((s) => ({
      selfWordId,
      eyes: { ...s.eyes, selfWord: { id: word.id, label: s.lang === "ru" ? word.labelRu : word.labelUz } },
    }));
    persistCurrent(get);
    if (get().backendMode === "live") {
      liteApi
        .saveQuiz({ selfWordId, markSaved: false })
        .then((st) => get().applyLiteState(st))
        .catch(() => undefined);
    }
  },

  showToast: (toast) => {
    set({ toast });
    setTimeout(() => {
      if (get().toast === toast) set({ toast: null });
    }, 3400);
  },

  clearReferralContext: () =>
    set((s) => ({
      referralContext: null,
      remoteReferralQuiz: null,
      preferredQuizSubMode: "eyes",
      startParam:
        s.startParam?.startsWith("r_") || s.startParam?.startsWith("ref_") || s.startParam?.startsWith("quiz_")
          ? null
          : s.startParam,
    })),

  clearLetterTarget: () =>
    set((s) => ({
      letterTarget: null,
      startParam: s.startParam?.startsWith("letter_") ? null : s.startParam,
    })),

  initApp: async () => {
    const startParam = getStartParam();
    const tgUser = getTelegramWebApp()?.initDataUnsafe?.user;
    const realTgId = tgUser?.id ?? get().tgId;
    const decodedRef = decodeReferralPayload(startParam);
    const decodedSync = decodeSyncPayload(startParam);

    let refOwnerTgId = decodedRef?.tgId ?? 0;
    if (!refOwnerTgId && startParam?.startsWith("ref_")) {
      refOwnerTgId = Number(startParam.slice(4).replace(/\D/g, "")) || 0;
    }

    const isSelfRef = refOwnerTgId > 0 && realTgId > 0 && refOwnerTgId === realTgId;

    if ((decodedRef || refOwnerTgId > 0) && !isSelfRef) {
      const curName = get().bootstrap.profile.name.trim();
      const validProfile = get().onboarded && isValidDisplayName(curName);
      set({
        startParam,
        referralContext: decodedRef,
        referralFriendName: decodedRef?.name ?? "Do'stingiz",
        preferredQuizSubMode: "friend",
        ...(validProfile ? { activeTab: "quiz" as const } : { onboarded: false }),
      });
    } else if (startParam?.startsWith("letter_")) {
      const targetId = Number(startParam.slice("letter_".length).replace(/\D/g, ""));
      set({
        activeTab: "letters",
        startParam,
        letterTarget: targetId > 0 && targetId !== realTgId ? { tgId: targetId } : null,
      });
    } else if (startParam === "letters") {
      set({ activeTab: "letters", startParam });
    } else if (startParam === "studio") {
      set({ activeTab: "studio", startParam });
    } else if (startParam === "play" || startParam?.startsWith("santa_")) {
      set({ activeHub: "play", startParam });
    }

    // Apply compact URL sync payload immediately as an optimistic/offline snapshot
    if (decodedSync && decodedSync.count > 0) {
      const syncedFriends: StoredRealFriend[] = decodedSync.friends.map((rf, i) => {
        const matchedWord = rf.wordId ? LOCAL_WORDS.find((w) => w.id === rf.wordId) : undefined;
        return {
          id: `tg_${i}_${rf.name.toLowerCase()}`,
          name: rf.name || "Do'st",
          username: rf.name.toLowerCase().replace(/\s+/g, "_"),
          avatarColor: FRIEND_COLORS[i % FRIEND_COLORS.length]!,
          score: Math.max(0, rf.score ?? 0),
          maxScore: Math.max(1, rf.total ?? 8),
          answered: rf.answered !== false,
          invitedCount: 0,
          wordLabel: matchedWord?.labelUz ?? "Do'st",
          ...(rf.countryCode ? { countryCode: rf.countryCode } : {}),
          ...(rf.phone ? { phone: rf.phone } : {}),
          joinedAt: new Date().toISOString(),
        };
      });
      const count = Math.max(decodedSync.count, syncedFriends.length);
      const prog = computeProgression(count, 0, get().lang);
      const { slots, metaMap } = realFriendsToSlots(syncedFriends);
      set((s) => ({
        realFriends: syncedFriends,
        friendMetaMap: metaMap,
        previewFriendsCount: null,
        bootstrap: {
          ...s.bootstrap,
          circle: {
            ...s.bootstrap.circle,
            stage: prog.stage,
            friendsCount: prog.friendsCount,
            directFriendsCount: prog.directFriendsCount,
            nextMilestone: prog.nextMilestone,
            starUnlocked: prog.starUnlocked,
            bonfireUnlocked: prog.bonfireUnlocked,
            danceUnlocked: prog.danceUnlocked,
          },
        },
        circle: {
          ...s.circle,
          progression: prog,
          slots,
        },
        eyes: buildEyesFromSlots(s.selfWordId, slots, metaMap, s.lang),
      }));
      persistCurrent(get);
    }

    // Connect to unified live Lite backend API
    try {
      const liveState = await liteApi.getState();
      get().applyLiteState(liveState);

      // If opened via referral in live mode and local profile wasn't yet onboarded on server, push local onboarded name
      const stAfter = get();
      if (!liveState.profile.onboarded && stAfter.onboarded && isValidDisplayName(stAfter.bootstrap.profile.name)) {
        liteApi
          .updateProfile({
            name: stAfter.bootstrap.profile.name,
            countryCode: stAfter.countryCode,
            countryLabel: stAfter.countryLabel,
            countryFlag: stAfter.countryFlag,
            phone: stAfter.phone,
            onboarded: true,
          })
          .then((updated) => get().applyLiteState(updated))
          .catch(() => undefined);
      }

      // Auto-register referral visit and fetch owner's real quiz live
      if (refOwnerTgId > 0 && refOwnerTgId !== liveState.profile.tgId) {
        const visitKey = `${liveState.profile.tgId}->${refOwnerTgId}`;
        if (lastVisitedInviterKey !== visitKey) {
          lastVisitedInviterKey = visitKey;
          liteApi
            .recordReferralVisit({
              refParam: startParam?.startsWith("r_") ? startParam : undefined,
              inviterTgId: refOwnerTgId,
              inviterName: decodedRef?.name,
            })
            .catch(() => undefined);
        }
        liteApi
          .getPublicQuiz(refOwnerTgId, startParam?.startsWith("r_") ? startParam : undefined)
          .then(({ quiz }) => {
            set({
              remoteReferralQuiz: quiz,
              referralFriendName: quiz.ownerName || decodedRef?.name || "Do'stingiz",
              referralContext: decodedRef ?? {
                tgId: quiz.ownerTgId,
                name: quiz.ownerName,
                countryIdx: countryCodeToIdx(quiz.countryCode),
                deckSeed: quiz.deckSeed,
                answers: quiz.answers,
              },
            });
          })
          .catch(() => undefined);
      } else if (refOwnerTgId > 0 && refOwnerTgId === liveState.profile.tgId) {
        get().clearReferralContext();
      }

      // Resolve letter target display name when opened via letter_<ownerTgId>
      const lTarget = get().letterTarget;
      if (lTarget && lTarget.tgId !== liveState.profile.tgId) {
        liteApi
          .getPublicQuiz(lTarget.tgId)
          .then(({ quiz }) => {
            set({ letterTarget: { tgId: lTarget.tgId, name: quiz.ownerName } });
          })
          .catch(() => undefined);
      }

      // If server confirms user is already onboarded and arrived via referral, route straight to friend quiz
      if (refOwnerTgId > 0 && refOwnerTgId !== liveState.profile.tgId && liveState.profile.onboarded) {
        set({ activeTab: "quiz", preferredQuizSubMode: "friend" });
      }
      return;
    } catch {
      // Fall back to offline mode cleanly if no backend responds
      if (refOwnerTgId > 0 && !isSelfRef) {
        liteApi
          .getPublicQuiz(refOwnerTgId, startParam?.startsWith("r_") ? startParam : undefined)
          .then(({ quiz }) => {
            set({
              remoteReferralQuiz: quiz,
              referralFriendName: quiz.ownerName,
            });
          })
          .catch(() => undefined);
      }

      set((s) => {
        const currentName = s.bootstrap.profile.name.trim();
        const hasChosenName = s.onboarded && isValidDisplayName(currentName);
        const fallbackName = hasChosenName ? currentName : s.bootstrap.profile.name || "Mehmon";
        return {
          backendMode: "offline",
          isDemoMode: true,
          loading: false,
          syncing: false,
          tgId: realTgId,
          bootstrap: {
            ...s.bootstrap,
            profile: { ...s.bootstrap.profile, name: fallbackName, tgId: realTgId || s.bootstrap.profile.tgId },
          },
          circle: { ...s.circle, ownerName: fallbackName },
        };
      });
    }
  },

  refreshState: async (silent = true) => {
    if (get().syncing) return;
    if (!silent) set({ syncing: true });
    try {
      const liveState = await liteApi.getState();
      get().applyLiteState(liveState);
      if (!silent) {
        get().showToast(get().lang === "ru" ? "Данные обновлены!" : "Statistika yangilandi!");
      }
    } catch {
      set({ syncing: false });
      if (!silent) {
        get().showToast(
          get().lang === "ru"
            ? "Нет связи с сервером (офлайн режим)"
            : "Server bilan aloqa yo'q (oflayn rejim)",
        );
      }
    }
  },

  selectTreeSkin: async (slug) => {
    set((s) => ({
      bootstrap: {
        ...s.bootstrap,
        profile: { ...s.bootstrap.profile, activeTree: slug },
        circle: { ...s.bootstrap.circle, arch: slug },
      },
      circle: { ...s.circle, archType: slug },
    }));
    persistCurrent(get);
    if (get().backendMode === "live") {
      liteApi.updateTree({ activeTree: slug }).then((st) => get().applyLiteState(st)).catch(() => undefined);
    }
    get().showToast(get().lang === "ru" ? "Цвет ёлки обновлён!" : "Archa rangi o'zgartirildi!");
  },

  completeOnboarding: (name, countryCode, countryLabel, countryFlag, phone = "", startIn = "archa") => {
    const cleanName = name.trim().slice(0, 24) || "Mehmon";
    const cleanPhone = phone.replace(/[^\d+\s()-]/g, "").trim().slice(0, 20);
    const s = get();
    const openedViaReferral = Boolean(
      s.referralContext ||
        s.remoteReferralQuiz ||
        s.startParam?.startsWith("r_") ||
        s.startParam?.startsWith("ref_") ||
        s.startParam?.startsWith("quiz_"),
    );

    const refSeed = s.remoteReferralQuiz?.deckSeed ?? s.referralContext?.deckSeed;
    const refCount = s.remoteReferralQuiz?.questionCount ?? s.referralContext?.answers.length ?? 8;
    const seenIds =
      typeof refSeed === "number" ? rememberDeckQuestions(refSeed, refCount) : new Set(recentShuffledQuestionIds);
    const keepAnswers = s.bootstrap.profile.name === cleanName && s.myAnswers.length === s.questionCount;
    const seed = s.tgId
      ? normalizeDeckSeed(s.tgId)
      : keepAnswers
        ? s.deckSeed
        : pickFreshDeckSeed(seenIds, s.questionCount, refSeed ?? s.deckSeed);
    const newAnswers = keepAnswers ? s.myAnswers : generateDefaultAnswers(seed, s.questionCount);

    const nextTab: MainTab = openedViaReferral
      ? "quiz"
      : startIn === "quiz_create"
        ? "quiz"
        : s.letterTarget
          ? "letters"
          : "archa";
    const nextQuizMode: QuizSubMode = openedViaReferral
      ? "friend"
      : startIn === "quiz_create"
        ? "create"
        : s.preferredQuizSubMode;

    const firstLocalSetup = s.backendMode === "offline" && !s.onboarded;
    const nextPoints = firstLocalSetup ? s.points + 25 : s.points;
    const nextOps = firstLocalSetup
      ? appendLocalOp(s.operations, "profile_setup", "Archa profili yaratildi", "Профиль ёлки создан", 25, nextPoints)
      : s.operations;

    set((cur) => ({
      onboarded: true,
      countryCode,
      countryLabel,
      countryFlag,
      phone: cleanPhone,
      deckSeed: keepAnswers ? cur.deckSeed : seed,
      myAnswers: newAnswers,
      activeTab: nextTab,
      preferredQuizSubMode: nextQuizMode,
      activeHub: "none",
      points: nextPoints,
      operations: nextOps,
      bootstrap: {
        ...cur.bootstrap,
        profile: { ...cur.bootstrap.profile, name: cleanName, region: countryLabel },
      },
      circle: {
        ...cur.circle,
        ownerName: cleanName,
      },
    }));
    persistCurrent(get);

    if (s.backendMode === "live") {
      liteApi
        .updateProfile({
          name: cleanName,
          countryCode,
          countryLabel,
          countryFlag,
          phone: cleanPhone,
          onboarded: true,
        })
        .then((st) => {
          get().applyLiteState(st);
          if ((st.pointsAwarded ?? 0) > 0) {
            get().showToast(
              s.lang === "ru"
                ? `🎉 Профиль создан! +${st.pointsAwarded} ⭐`
                : `🎉 Profil saqlandi! +${st.pointsAwarded} ⭐`,
            );
          }
        })
        .catch(() => undefined);
    }
  },

  reopenOnboarding: () => set({ onboarded: false }),

  resetProfile: () => {
    const fresh = makeFreshPersisted();
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(RETENTION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
    const botUsername = get().botUsername;
    set({
      onboarded: false,
      activeTab: "archa",
      preferredQuizSubMode: "eyes",
      activeHub: "none",
      activeModal: "none",
      countryCode: fresh.countryCode,
      countryLabel: fresh.countryLabel,
      countryFlag: fresh.countryFlag,
      phone: "",
      selfWordId: 1,
      tgId: fresh.tgId,
      deckSeed: fresh.deckSeed,
      questionCount: 8,
      myAnswers: fresh.myAnswers,
      customOptions: {},
      activePresetId: "natural",
      points: 0,
      streak: 1,
      lastHourlyClaimAt: null,
      goldenBoostUntil: null,
      lastSparkAt: null,
      revealedClues: [],
      placedOrnaments: [],
      realFriends: [],
      friendMetaMap: {},
      realLetters: [],
      operations: [],
      previewFriendsCount: null,
      bootstrap: buildDefaultBootstrap(fresh),
      circle: {
        ownerId: String(fresh.tgId || 0),
        ownerName: "Mehmon",
        archType: "classic",
        progression: computeProgression(0, 0, get().lang),
        slots: [],
        inviteLink: `https://t.me/${botUsername}`,
        etag: '"local"',
      },
      inbox: realLettersToInbox([], false),
      eyes: buildEyesFromSlots(1, [], {}, get().lang),
    });
  },

  applyStylePreset: (presetId) => {
    const preset = STYLE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    set({ activePresetId: presetId, placedOrnaments: [...preset.ornaments] });
    persistCurrent(get);
    if (get().backendMode === "live") {
      liteApi
        .updateTree({ activePresetId: presetId, placedOrnaments: preset.ornaments })
        .then((st) => get().applyLiteState(st))
        .catch(() => undefined);
    }
  },

  toggleOrnament: (ornamentId) => {
    set((s) => {
      const exists = s.placedOrnaments.includes(ornamentId);
      const next = exists
        ? s.placedOrnaments.filter((id) => id !== ornamentId)
        : [...s.placedOrnaments, ornamentId];
      return { placedOrnaments: next, activePresetId: "custom" };
    });
    persistCurrent(get);
    if (get().backendMode === "live") {
      const s = get();
      liteApi
        .updateTree({ activePresetId: "custom", placedOrnaments: s.placedOrnaments })
        .then((st) => get().applyLiteState(st))
        .catch(() => undefined);
    }
  },

  setMyAnswer: (questionIndex, optIndex) => {
    set((s) => {
      const next = resizeAnswers([...s.myAnswers], s.deckSeed, s.questionCount);
      next[questionIndex] = Math.max(0, Math.min(4, optIndex));
      return { myAnswers: next };
    });
    persistCurrent(get);
  },

  setCustomOption: (questionIndex, text) => {
    const clean = text.trim() ? text.replace(/^\s+/, "").slice(0, 48) : "";
    set((s) => {
      const nextCustom = { ...s.customOptions };
      const nextAnswers = resizeAnswers([...s.myAnswers], s.deckSeed, s.questionCount);
      if (clean) {
        nextCustom[String(questionIndex)] = clean;
      } else {
        delete nextCustom[String(questionIndex)];
        if (nextAnswers[questionIndex] === 4) {
          nextAnswers[questionIndex] = 0;
        }
      }
      return { customOptions: nextCustom, myAnswers: nextAnswers };
    });
    persistCurrent(get);
  },

  randomizeMyQuiz: () => {
    const s = get();
    const seen = rememberDeckQuestions(s.deckSeed, s.questionCount);
    const refSeed = s.remoteReferralQuiz?.deckSeed ?? s.referralContext?.deckSeed;
    const refCount = s.remoteReferralQuiz?.questionCount ?? s.referralContext?.answers.length ?? 8;
    if (typeof refSeed === "number") {
      for (const id of rememberDeckQuestions(refSeed, refCount)) seen.add(id);
    }
    const nextSeed = pickFreshDeckSeed(seen, s.questionCount, s.deckSeed);
    rememberDeckQuestions(nextSeed, s.questionCount);
    const nextAnswers = generateDefaultAnswers(nextSeed + (Date.now() % 97), s.questionCount);
    set({ deckSeed: nextSeed, myAnswers: nextAnswers, customOptions: {} });
    persistCurrent(get);
    if (s.backendMode === "live") {
      liteApi
        .saveQuiz({
          deckSeed: nextSeed,
          questionCount: s.questionCount,
          myAnswers: nextAnswers,
          customOptions: {},
          markSaved: false,
        })
        .then((st) => get().applyLiteState(st))
        .catch(() => undefined);
    }
  },

  saveMyQuiz: async () => {
    const s = get();
    persistCurrent(get);
    if (s.backendMode === "live") {
      try {
        const st = await liteApi.saveQuiz({
          deckSeed: s.deckSeed,
          questionCount: s.questionCount,
          myAnswers: s.myAnswers,
          customOptions: s.customOptions,
          selfWordId: s.selfWordId,
          markSaved: true,
        });
        get().applyLiteState(st);
        const bonus = st.pointsAwarded ? ` (+${st.pointsAwarded} ⭐)` : "";
        get().showToast(
          s.lang === "ru"
            ? `✅ Личный тест сохранён${bonus}! Поделитесь ссылкой`
            : `✅ Savolnomangiz serverga saqlandi${bonus}! Do'stlarga ulashing`,
        );
        return true;
      } catch (err) {
        get().showToast(err instanceof Error ? err.message : "Xatolik yuz berdi");
        return false;
      }
    }
    const alreadySaved = s.operations.some((o) => o.type === "quiz_saved");
    if (!alreadySaved) {
      const nextPoints = s.points + 20;
      set({
        points: nextPoints,
        operations: appendLocalOp(s.operations, "quiz_saved", "Shaxsiy savolnoma saqlandi", "Личный тест сохранён", 20, nextPoints),
      });
      persistCurrent(get);
    }
    get().showToast(
      s.lang === "ru" ? "Уникальный тест готов к отправке!" : "Shaxsiy savolnomangiz tayyor! Ulashing",
    );
    return true;
  },

  submitReferralGuess: async (answersByIndex, wordId, fallbackScore, fallbackMax) => {
    const s = get();
    const solvedSeed = s.remoteReferralQuiz?.deckSeed ?? s.referralContext?.deckSeed;
    if (typeof solvedSeed === "number") {
      rememberDeckQuestions(solvedSeed, answersByIndex.length || fallbackMax || 8);
    }
    const ownerTgId = s.remoteReferralQuiz?.ownerTgId ?? s.referralContext?.tgId ?? 0;
    const fallbackPercent = Math.round((fallbackScore / Math.max(1, fallbackMax)) * 100);

    if (s.backendMode === "live" && ownerTgId > 0 && ownerTgId !== s.tgId) {
      try {
        const res = await liteApi.submitGuess(ownerTgId, {
          answers: answersByIndex,
          wordId,
          refParam: s.startParam?.startsWith("r_") ? s.startParam : undefined,
          friendName: s.bootstrap.profile.name,
          countryCode: s.countryCode,
          phone: s.phone || undefined,
        });
        get().applyLiteState(res.state);
        if (s.remoteReferralQuiz) {
          set({
            remoteReferralQuiz: {
              ...s.remoteReferralQuiz,
              alreadyAnswered: true,
              previousScore: res.score,
              previousTotal: res.maxScore,
            },
          });
        }
        return {
          mode: "live",
          score: res.score,
          max: res.maxScore,
          percent: res.percent,
          friendPointsAwarded: res.friendPointsAwarded,
          inviterTotalCount: res.inviterTotalCount,
        };
      } catch (err) {
        return {
          mode: "offline",
          score: fallbackScore,
          max: fallbackMax,
          percent: fallbackPercent,
          friendPointsAwarded: 0,
          error: err instanceof Error ? err.message : "Yuborishda xatolik",
        };
      }
    }

    return {
      mode: "offline",
      score: fallbackScore,
      max: fallbackMax,
      percent: fallbackPercent,
      friendPointsAwarded: 0,
    };
  },

  getMyReferralUrl: () => {
    const s = get();
    const hasCustom =
      Object.keys(s.customOptions).length > 0 || s.myAnswers.slice(0, s.questionCount).some((a) => a === 4);
    if (hasCustom && s.backendMode === "offline") {
      const v2 = encodeReferralPayload({
        tgId: s.tgId,
        name: s.bootstrap.profile.name,
        countryIdx: countryCodeToIdx(s.countryCode),
        deckSeed: s.deckSeed,
        answers: s.myAnswers.slice(0, s.questionCount),
        customOptions: s.customOptions,
      });
      const origin =
        typeof window !== "undefined" && /^https?:\/\//i.test(window.location.origin)
          ? window.location.origin
          : "https://archaa-ai.web.app";
      return `${origin}/?startapp=${v2}`;
    }
    const code = encodeReferralPayload({
      tgId: s.tgId,
      name: s.bootstrap.profile.name,
      countryIdx: countryCodeToIdx(s.countryCode),
      deckSeed: s.deckSeed,
      answers: s.myAnswers.slice(0, 8).map((a) => (a >= 4 ? 0 : a)),
    });
    return `https://t.me/${s.botUsername}?start=${code}`;
  },

  getMyLetterUrl: () => {
    const s = get();
    if (s.tgId > 0) {
      return `https://t.me/${s.botUsername}?start=letter_${s.tgId}`;
    }
    return `https://t.me/${s.botUsername}`;
  },

  setPreviewFriendsCount: (count) => {
    if (count === null) {
      set({ previewFriendsCount: null });
      return;
    }
    set({ previewFriendsCount: Math.max(0, Math.min(20, Math.round(count))) });
  },

  recordRealFriendLocal: ({ name, wordLabel, score, maxScore = 8, countryCode, phone }) => {
    set((s) => {
      const cleanName = name.trim().slice(0, 24) || "Do'st";
      const nextFriend: StoredRealFriend = {
        id: `f_${Date.now()}_${s.realFriends.length}`,
        name: cleanName,
        username: cleanName.toLowerCase().replace(/\s+/g, "_"),
        avatarColor: FRIEND_COLORS[s.realFriends.length % FRIEND_COLORS.length]!,
        score: Math.max(0, score),
        maxScore: Math.max(1, maxScore),
        answered: true,
        invitedCount: 0,
        wordLabel: wordLabel || "Do'st",
        ...(countryCode ? { countryCode } : {}),
        ...(phone ? { phone } : {}),
        joinedAt: new Date().toISOString(),
      };
      const nextList = [...s.realFriends, nextFriend];
      const prog = computeProgression(nextList.length, s.circle.progression.networkFriendsCount, s.lang);
      const { slots, metaMap } = realFriendsToSlots(nextList);
      const earned = score * 5;
      const nextPoints = s.points + earned;
      return {
        realFriends: nextList,
        friendMetaMap: metaMap,
        previewFriendsCount: null,
        points: nextPoints,
        operations: appendLocalOp(
          s.operations,
          "quiz_guessed",
          `${cleanName} natijasi saqlandi (${score}/${maxScore})`,
          `Сохранён результат ${cleanName} (${score}/${maxScore})`,
          earned,
          nextPoints,
        ),
        bootstrap: {
          ...s.bootstrap,
          circle: {
            ...s.bootstrap.circle,
            stage: prog.stage,
            friendsCount: prog.friendsCount,
            directFriendsCount: prog.directFriendsCount,
            nextMilestone: prog.nextMilestone,
            starUnlocked: prog.starUnlocked,
            bonfireUnlocked: prog.bonfireUnlocked,
            danceUnlocked: prog.danceUnlocked,
          },
        },
        circle: {
          ...s.circle,
          progression: prog,
          slots,
        },
        eyes: buildEyesFromSlots(s.selfWordId, slots, metaMap, s.lang),
      };
    });
    persistCurrent(get);
  },

  sendLetter: async ({ text, hintType, hintText, isSelfNote }) => {
    const s = get();
    const target = !isSelfNote && s.letterTarget && s.letterTarget.tgId !== s.tgId ? s.letterTarget : null;
    if (s.backendMode === "live") {
      try {
        const res = await liteApi.createLetter({
          toTgId: target?.tgId,
          text: text.trim(),
          hintType,
          hintText: hintText?.trim() || undefined,
          isSelfNote: !target,
        });
        get().applyLiteState(res.state);
        if (target) get().clearLetterTarget();
        return { ok: true, isSelf: res.isSelfNote, pointsEarned: res.senderPointsAwarded };
      } catch (err) {
        get().showToast(err instanceof Error ? err.message : "Xatolik");
        return { ok: false, isSelf: !target, pointsEarned: 0 };
      }
    }

    const nextPoints = s.points + 10;
    set((cur) => {
      const nextLetter: StoredRealLetter = {
        capsuleId: String(Date.now()).slice(-6),
        hintType,
        hintText: hintText?.trim() || null,
        senderDisplay: hintType === "named" ? cur.bootstrap.profile.name : null,
        isSelfNote: true,
        guessAttemptsLeft: 2,
        guessedCorrectly: false,
        text: text.trim(),
        replyText: null,
        createdAt: new Date().toISOString(),
      };
      const nextLetters = [nextLetter, ...cur.realLetters];
      return {
        realLetters: nextLetters,
        points: nextPoints,
        operations: appendLocalOp(
          cur.operations,
          "letter_sent",
          "Sirli 2027 maktubi muhrlandi",
          "Тайное письмо 2027 запечатано",
          10,
          nextPoints,
        ),
        inbox: realLettersToInbox(nextLetters, cur.inbox.isMidnightUnlocked),
        bootstrap: { ...cur.bootstrap, unreadLettersCount: nextLetters.length },
      };
    });
    persistCurrent(get);
    return { ok: true, isSelf: true, pointsEarned: 10 };
  },

  guessWhoLetter: async (capsuleId, candidateUserId, candidateName) => {
    const s = get();
    if (s.backendMode === "live") {
      try {
        const res = await liteApi.guessLetter(capsuleId, Number(candidateUserId));
        get().applyLiteState(res.state);
        get().showToast(
          res.correct
            ? s.lang === "ru"
              ? `🎉 Угадали! Автор: ${res.revealedName} (+25 ⭐)`
              : `🎉 To'g'ri topdingiz: ${res.revealedName}! (+25 ⭐)`
            : s.lang === "ru"
              ? `Не угадали. Осталось попыток: ${res.attemptsLeft}`
              : `Topolmadingiz. Qolgan urinishlar: ${res.attemptsLeft}`,
        );
      } catch (err) {
        get().showToast(err instanceof Error ? err.message : "Xatolik");
      }
      return;
    }

    set((cur) => {
      const nextLetters = cur.realLetters.map((l) =>
        l.capsuleId === capsuleId
          ? { ...l, guessAttemptsLeft: Math.max(0, (l.guessAttemptsLeft ?? 2) - 1) }
          : l,
      );
      return {
        realLetters: nextLetters,
        inbox: realLettersToInbox(nextLetters, cur.inbox.isMidnightUnlocked),
      };
    });
    persistCurrent(get);
    get().showToast(
      s.lang === "ru"
        ? `Вы предположили: ${candidateName}. Имя откроется 1 января!`
        : `Taxminingiz saqlandi: ${candidateName}!`,
    );
  },

  replyLetter: async (capsuleId, replyText) => {
    const s = get();
    if (s.backendMode === "live") {
      try {
        const res = await liteApi.replyLetter(capsuleId, replyText.trim());
        get().applyLiteState(res.state);
        get().showToast(s.lang === "ru" ? "Ответ отправлен!" : "Javob yuborildi!");
      } catch (err) {
        get().showToast(err instanceof Error ? err.message : "Xatolik");
      }
      return;
    }
    set((cur) => {
      const nextLetters = cur.realLetters.map((l) =>
        l.capsuleId === capsuleId ? { ...l, replyText: replyText.trim() } : l,
      );
      return {
        realLetters: nextLetters,
        inbox: realLettersToInbox(nextLetters, cur.inbox.isMidnightUnlocked),
      };
    });
    persistCurrent(get);
    get().showToast(s.lang === "ru" ? "Ответ сохранён!" : "Javob saqlandi!");
  },

  setDemoMidnightUnlocked: (manifest) => {
    set((s) => ({
      midnightManifest: manifest,
      inbox: realLettersToInbox(s.realLetters, true),
    }));
  },

  claimHourlyGift: async () => {
    const s = get();
    if (s.backendMode === "live") {
      try {
        const res = await liteApi.claimHourlyGift();
        get().applyLiteState(res.state);
        return { ok: res.ok, pointsEarned: res.pointsEarned, unlockedClue: res.unlockedClue };
      } catch {
        return { ok: false, pointsEarned: 0, unlockedClue: null };
      }
    }

    const now = Date.now();
    if (s.lastHourlyClaimAt && now - s.lastHourlyClaimAt < HOURLY_COOLDOWN_MS) {
      return { ok: false, pointsEarned: 0, unlockedClue: null };
    }
    const isGolden = Boolean(s.goldenBoostUntil && s.goldenBoostUntil > now);
    const nextStreak = s.lastHourlyClaimAt ? s.streak + 1 : 1;
    const basePts = 25 + Math.min(25, nextStreak * 5);
    const pointsEarned = isGolden ? basePts * 2 : basePts;

    const firstLetter = s.inbox.items[s.revealedClues.length % Math.max(1, s.inbox.items.length)];
    const nextClueTemplate = firstLetter ? CLUE_POOL[s.revealedClues.length % CLUE_POOL.length] : null;
    const unlockedClue: RevealedClue | null =
      firstLetter && nextClueTemplate
        ? {
            id: `clue_${now}`,
            capsuleId: firstLetter.capsuleId,
            textUz: nextClueTemplate.textUz,
            textRu: nextClueTemplate.textRu,
            unlockedAt: now,
          }
        : null;

    const nextGolden = nextStreak === 1 || nextStreak % 2 === 0 ? now + 2 * HOURLY_COOLDOWN_MS : s.goldenBoostUntil;
    const nextClues = unlockedClue ? [unlockedClue, ...s.revealedClues].slice(0, 12) : s.revealedClues;
    const nextPoints = s.points + pointsEarned;
    set({
      points: nextPoints,
      streak: nextStreak,
      lastHourlyClaimAt: now,
      goldenBoostUntil: nextGolden,
      revealedClues: nextClues,
      operations: appendLocalOp(
        s.operations,
        "hourly_gift",
        `Soatlik sirli sovg'a (seriya ${nextStreak}${isGolden ? ", 2X" : ""})`,
        `Часовой сюрприз (серия ${nextStreak}${isGolden ? ", 2X" : ""})`,
        pointsEarned,
        nextPoints,
      ),
    });
    persistCurrent(get);
    return { ok: true, pointsEarned, unlockedClue };
  },

  triggerTreeSpark: async () => {
    const s = get();
    if (s.backendMode === "live") {
      try {
        const res = await liteApi.triggerSpark();
        get().applyLiteState(res.state);
        return { pointsEarned: res.pointsEarned };
      } catch {
        return { pointsEarned: 0 };
      }
    }

    const now = Date.now();
    const canEarn = !s.lastSparkAt || now - s.lastSparkAt >= 30 * 60 * 1000;
    const isGolden = Boolean(s.goldenBoostUntil && s.goldenBoostUntil > now);
    const pointsEarned = canEarn ? (isGolden ? 20 : 10) : 0;
    if (pointsEarned > 0) {
      const nextPoints = s.points + pointsEarned;
      set({
        points: nextPoints,
        lastSparkAt: now,
        operations: appendLocalOp(
          s.operations,
          "tree_spark",
          `Archa uchqunlari yoqildi${isGolden ? " (2X)" : ""}`,
          `Зажжены огни ёлки${isGolden ? " (2X)" : ""}`,
          pointsEarned,
          nextPoints,
        ),
      });
      persistCurrent(get);
    }
    return { pointsEarned };
  },

  trackCardCreated: (recipientLabel, count = 1) => {
    const s = get();
    if (s.backendMode === "live") {
      liteApi
        .recordCardCreated(recipientLabel, count)
        .then((res) => get().applyLiteState(res.state))
        .catch(() => undefined);
      return;
    }
    const earned = Math.min(5, Math.max(1, count)) * 10;
    const nextPoints = s.points + earned;
    set({
      points: nextPoints,
      operations: appendLocalOp(
        s.operations,
        "card_created",
        count > 1 ? `${count} ta tabriknoma yaratildi` : `${recipientLabel} uchun tabriknoma yaratildi`,
        count > 1 ? `Создано ${count} открыток` : `Создана открытка для ${recipientLabel}`,
        earned,
        nextPoints,
      ),
    });
    persistCurrent(get);
  },
}));
