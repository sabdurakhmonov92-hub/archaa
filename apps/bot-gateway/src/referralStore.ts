import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const NEW_YEAR_UNLOCK_MS = Date.parse("2026-12-31T19:00:00.000Z"); // 2027-01-01 00:00 UTC+5
export const HOURLY_COOLDOWN_MS = 60 * 60 * 1000;
export const SPARK_COOLDOWN_MS = 30 * 60 * 1000;
export const MAX_REFERRAL_DEPTH = 15;
export const MAX_OPERATIONS_PER_USER = 100;

const COUNTRY_ORDER = ["UZ", "KZ", "KG", "TJ", "OTHER"] as const;

const WORD_LABELS: Record<number, { uz: string; ru: string }> = {
  1: { uz: "Samimiy", ru: "Искренний" },
  2: { uz: "Hazilkash", ru: "Весёлый" },
  3: { uz: "Ishonchli", ru: "Надёжный" },
  4: { uz: "Aqlli", ru: "Умный" },
  5: { uz: "Mehribon", ru: "Добрый" },
  6: { uz: "Ijodkor", ru: "Креативный" },
  7: { uz: "Quvnoq", ru: "Жизнерадостный" },
  8: { uz: "Sadoqatli", ru: "Преданный" },
  9: { uz: "Jasur", ru: "Смелый" },
  10: { uz: "Nozik", ru: "Чуткий" },
  11: { uz: "Zamonaviy", ru: "Стильный" },
  12: { uz: "G'ayratli", ru: "Энергичный" },
  13: { uz: "Sabrli", ru: "Терпеливый" },
  14: { uz: "Kuzatuvchan", ru: "Внимательный" },
  15: { uz: "Romantik", ru: "Романтичный" },
  16: { uz: "Chaqqon", ru: "Находчивый" },
  17: { uz: "Dono", ru: "Мудрый" },
  18: { uz: "Ochiqko'ngil", ru: "Открытый" },
  19: { uz: "Sirli", ru: "Загадочный" },
  20: { uz: "Ilhomlantiruvchi", ru: "Вдохновляющий" },
  21: { uz: "Tirishqoq", ru: "Упорный" },
  22: { uz: "Halol", ru: "Честный" },
  23: { uz: "Pozitiv", ru: "Позитивный" },
  24: { uz: "Yordamchi", ru: "Отзывчивый" },
  25: { uz: "Jozibali", ru: "Обаятельный" },
  26: { uz: "Kamtar", ru: "Скромный" },
  27: { uz: "Orzumand", ru: "Мечтательный" },
  28: { uz: "Yetakchi", ru: "Лидер" },
  29: { uz: "Erkin", ru: "Свободный" },
  30: { uz: "Madaniyatli", ru: "Интеллигентный" },
  31: { uz: "Kirishimli", ru: "Общительный" },
  32: { uz: "Beparvo emas", ru: "Неравнодушный" },
  33: { uz: "Tezkor", ru: "Шустрый" },
  34: { uz: "Bosiq", ru: "Спокойный" },
  35: { uz: "Saxiy", ru: "Щедрый" },
  36: { uz: "Zukko", ru: "Сообразительный" },
  37: { uz: "Mustaqil", ru: "Независимый" },
  38: { uz: "Chiroyli qalbli", ru: "Душевный" },
  39: { uz: "Talantli", ru: "Талантливый" },
  40: { uz: "Baxt keltiruvchi", ru: "Солнечный" },
};

const CLUE_TEMPLATES: Array<{ textUz: string; textRu: string }> = [
  {
    textUz: "Bu maktub egasi yaqinda bayram archangizga tashrif buyurgan",
    textRu: "Автор этого письма недавно заходил на вашу ёлку",
  },
  {
    textUz: "Maktub 2027-yil 1-yanvar soat 00:00 da to'liq ochiladi",
    textRu: "Письмо полностью откроется 1 января 2027 года в 00:00",
  },
  {
    textUz: "Muallif sizga iliq tilak qoldirish uchun maxsus havolangizdan kirgan",
    textRu: "Автор перешёл по вашей личной ссылке, чтобы оставить тёплое пожелание",
  },
];

export type LetterHintType = "anonymous" | "emoji" | "initial" | "named";

export type OperationType =
  | "profile_setup"
  | "quiz_saved"
  | "referral_join"
  | "network_referral"
  | "quiz_guessed"
  | "quiz_completed"
  | "letter_sent"
  | "letter_received"
  | "letter_guessed"
  | "hourly_gift"
  | "tree_spark"
  | "card_created"
  | "tree_styled";

export interface StoredClue {
  id: string;
  capsuleId: string;
  textUz: string;
  textRu: string;
  unlockedAt: number;
}

export interface StoredUserProfile {
  tgId: number;
  name: string;
  username?: string;
  lang: "uz" | "ru";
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
  cardRewardDay?: string;
  cardRewardCountToday?: number;
  revealedClues: StoredClue[];
  createdAt: string;
  updatedAt: string;
}

export interface StoredFriend {
  tgId: number;
  name: string;
  username?: string;
  score: number;
  total: number;
  answered?: boolean;
  wordId?: number;
  wordLabel?: string;
  countryCode?: string;
  phone?: string;
  joinedAt: string;
  answeredAt?: string;
}

export interface StoredBotLetter {
  id: string;
  fromTgId: number;
  fromName: string;
  text: string;
  hintType?: LetterHintType;
  hintText?: string | null;
  isSelfNote?: boolean;
  replyText?: string | null;
  guessAttemptsLeft?: number;
  guessedCorrectly?: boolean;
  revealedName?: string | null;
  createdAt: string;
}

export interface StoredOperation {
  id: string;
  dedupeKey?: string;
  type: OperationType;
  titleUz: string;
  titleRu: string;
  deltaPoints: number;
  balanceAfter: number;
  createdAt: string;
}

export interface StoredSantaMember {
  tgId: number;
  name: string;
  joinedAt: string;
}

export interface StoredSantaQa {
  id: string;
  fromTgId: number;
  toTgId: number;
  targetRole: "giver" | "recipient";
  text: string;
  createdAt: string;
}

export interface StoredSantaGroup {
  groupId: string;
  inviteCode: string;
  title: string;
  budgetHint?: string;
  ownerTgId: number;
  status: "open" | "drawn";
  members: StoredSantaMember[];
  assignments: Record<string, number>; // giverTgId -> recipientTgId
  qa: StoredSantaQa[];
  createdAt: string;
}

export interface ReferralDb {
  version?: number;
  users: Record<string, StoredFriend[]>;
  letters?: Record<string, StoredBotLetter[]>;
  profiles?: Record<string, StoredUserProfile>;
  operations?: Record<string, StoredOperation[]>;
  santaGroups?: Record<string, StoredSantaGroup>;
}

export interface EncodedMiniReferral {
  tgId: number;
  name: string;
  countryIdx: number;
  deckSeed: number;
  answers: number[];
}

export interface AncestorCredit {
  ancestorTgId: number;
  depth: number;
  pointsAwarded: number;
  totalFriendsCount: number;
}

export interface ProgressionSummary {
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

const DEFAULT_DATA_DIR = fileURLToPath(new URL("../data", import.meta.url));
const DEFAULT_DB_FILE = path.join(DEFAULT_DATA_DIR, "referrals.json");

function getDbFilePath(): string {
  const custom = process.env.LITE_DATA_FILE?.trim();
  return custom ? path.resolve(custom) : DEFAULT_DB_FILE;
}

export function getWordLabel(wordId: number | undefined, lang: "uz" | "ru" = "uz"): string | undefined {
  if (!wordId || !Number.isFinite(wordId)) return undefined;
  const entry = WORD_LABELS[Math.floor(wordId)];
  return entry ? entry[lang] : undefined;
}

export function generateDefaultAnswers(seed: number, count = 8): number[] {
  let state = (seed + 7) * 1103515245;
  return Array.from({ length: count }, () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state % 4;
  });
}

export function countryCodeToIdx(code: string): number {
  const idx = COUNTRY_ORDER.indexOf(code.toUpperCase() as (typeof COUNTRY_ORDER)[number]);
  return idx >= 0 ? idx : 4;
}

export function countryIdxToCode(idx: number): string {
  return COUNTRY_ORDER[idx] ?? "OTHER";
}

function defaultCountryMeta(code: string): { label: string; flag: string } {
  switch (code.toUpperCase()) {
    case "KZ":
      return { label: "Qozog'iston", flag: "🇰🇿" };
    case "KG":
      return { label: "Qirg'iziston", flag: "🇰🇬" };
    case "TJ":
      return { label: "Tojikiston", flag: "🇹🇯" };
    case "OTHER":
      return { label: "Boshqa davlat", flag: "🌍" };
    default:
      return { label: "O'zbekiston", flag: "🇺🇿" };
  }
}

function makeDefaultProfile(
  tgId: number,
  seed?: { name?: string; username?: string; lang?: "uz" | "ru" },
): StoredUserProfile {
  const now = new Date().toISOString();
  const deckSeed = Math.abs(Math.floor(tgId)) % 65536;
  return {
    tgId,
    name: (seed?.name ?? "").trim().slice(0, 24) || "Mehmon",
    ...(seed?.username ? { username: seed.username.replace(/^@/, "").slice(0, 48) } : {}),
    lang: seed?.lang === "ru" ? "ru" : "uz",
    onboarded: false,
    countryCode: "UZ",
    countryLabel: "O'zbekiston",
    countryFlag: "🇺🇿",
    activeTree: "classic",
    activePresetId: "natural",
    placedOrnaments: [],
    selfWordId: 1,
    deckSeed,
    questionCount: 8,
    myAnswers: generateDefaultAnswers(deckSeed, 8),
    quizSaved: false,
    points: 0,
    streak: 1,
    lastHourlyClaimAt: null,
    goldenBoostUntil: null,
    lastSparkAt: null,
    revealedClues: [],
    createdAt: now,
    updatedAt: now,
  };
}

function makeOpId(): string {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function ensureProfile(
  db: ReferralDb,
  tgId: number,
  hint?: { name?: string; username?: string; lang?: "uz" | "ru" },
): StoredUserProfile {
  if (!db.profiles) db.profiles = {};
  const key = String(tgId);
  let profile = db.profiles[key];
  if (!profile) {
    profile = makeDefaultProfile(tgId, hint);
    db.profiles[key] = profile;
  } else {
    if (hint?.username) {
      profile.username = hint.username.replace(/^@/, "").slice(0, 48);
    }
    if (hint?.name && (!profile.name || profile.name === "Mehmon") && !profile.onboarded) {
      profile.name = hint.name.trim().slice(0, 24) || profile.name;
    }
  }
  return profile;
}

function addOperation(
  db: ReferralDb,
  tgId: number,
  op: {
    dedupeKey?: string;
    type: OperationType;
    titleUz: string;
    titleRu: string;
    deltaPoints: number;
  },
): { applied: boolean; operation: StoredOperation } {
  if (!db.operations) db.operations = {};
  const key = String(tgId);
  const list = db.operations[key] ?? [];
  if (op.dedupeKey) {
    const existing = list.find((item) => item.dedupeKey === op.dedupeKey);
    if (existing) {
      return { applied: false, operation: existing };
    }
  }

  const profile = ensureProfile(db, tgId);
  const delta = Math.round(op.deltaPoints);
  profile.points = Math.max(0, (profile.points ?? 0) + delta);
  profile.updatedAt = new Date().toISOString();

  const created: StoredOperation = {
    id: makeOpId(),
    ...(op.dedupeKey ? { dedupeKey: op.dedupeKey } : {}),
    type: op.type,
    titleUz: op.titleUz,
    titleRu: op.titleRu,
    deltaPoints: delta,
    balanceAfter: profile.points,
    createdAt: new Date().toISOString(),
  };
  list.unshift(created);
  db.operations[key] = list.slice(0, MAX_OPERATIONS_PER_USER);
  return { applied: true, operation: created };
}

function wouldCreateCycle(db: ReferralDb, inviterTgId: number, inviteeTgId: number): boolean {
  if (inviterTgId === inviteeTgId) return true;
  const visited = new Set<number>([inviteeTgId]);
  let cursor: number | undefined = inviterTgId;
  let steps = 0;
  while (cursor && cursor > 0 && steps < MAX_REFERRAL_DEPTH + 2) {
    if (visited.has(cursor)) return true;
    visited.add(cursor);
    cursor = db.profiles?.[String(cursor)]?.referredByTgId;
    steps += 1;
  }
  return false;
}

function normalizeAndMigrateDb(raw: ReferralDb): { db: ReferralDb; mutated: boolean } {
  let mutated = false;
  const db: ReferralDb = {
    version: raw.version ?? 2,
    users: raw.users ?? {},
    letters: raw.letters ?? {},
    profiles: raw.profiles ?? {},
    operations: raw.operations ?? {},
    santaGroups: raw.santaGroups ?? {},
  };

  for (const [inviterKey, friends] of Object.entries(db.users)) {
    const inviterTgId = Number(inviterKey);
    if (!Number.isFinite(inviterTgId) || inviterTgId <= 0 || !Array.isArray(friends)) continue;
    ensureProfile(db, inviterTgId);
    for (const f of friends) {
      if (typeof f.answered !== "boolean") {
        f.answered = Boolean(f.score > 0 || f.wordId || f.answeredAt);
        mutated = true;
      }
      if (f.wordId && !f.wordLabel) {
        f.wordLabel = getWordLabel(f.wordId, "uz");
        mutated = true;
      }
      if (f.tgId > 0 && f.tgId !== inviterTgId) {
        const friendProfile = ensureProfile(db, f.tgId, { name: f.name, username: f.username });
        if (!friendProfile.referredByTgId && !wouldCreateCycle(db, inviterTgId, f.tgId)) {
          friendProfile.referredByTgId = inviterTgId;
          mutated = true;
        }
        const joinRes = addOperation(db, inviterTgId, {
          dedupeKey: `ref_join_${f.tgId}`,
          type: "referral_join",
          titleUz: `${f.name || "Do'st"} referal havolangizdan kirdi`,
          titleRu: `${f.name || "Друг"} перешёл(ла) по вашей ссылке`,
          deltaPoints: 50,
        });
        if (joinRes.applied) mutated = true;
      }
    }
  }

  for (const [ownerKey, list] of Object.entries(db.letters!)) {
    const ownerTgId = Number(ownerKey);
    if (!Number.isFinite(ownerTgId) || ownerTgId <= 0 || !Array.isArray(list)) continue;
    ensureProfile(db, ownerTgId);
    for (const l of list) {
      if (!l.hintType) {
        l.hintType = "anonymous";
        mutated = true;
      }
      if (typeof l.guessAttemptsLeft !== "number") {
        l.guessAttemptsLeft = 2;
        mutated = true;
      }
      if (typeof l.guessedCorrectly !== "boolean") {
        l.guessedCorrectly = false;
        mutated = true;
      }
    }
  }

  if (raw.version !== 2) {
    db.version = 2;
    mutated = true;
  }

  return { db, mutated };
}

interface LeaderboardRow {
  tgId: number;
  name: string;
  countryCode: string;
  directCount: number;
  networkCount: number;
  totalFriends: number;
  points: number;
  stage: number;
}

interface StoreStatsValue {
  usersCount: number;
  referralsCount: number;
  lettersCount: number;
}

interface DbCacheEntry {
  filePath: string;
  db: ReferralDb;
  version: number;
  dirty: boolean;
  flushing: boolean;
  flushPending: boolean;
  writesPending: number;
  timer: ReturnType<typeof setTimeout> | null;
  lastStatSig: string | null;
  lastStatCheckedAt: number;
  leaderboardVersion: number;
  leaderboardComputedAt: number;
  leaderboardRows: LeaderboardRow[] | null;
  statsVersion: number;
  statsComputedAt: number;
  statsValue: StoreStatsValue | null;
}

const EXPLICIT_FLUSH_DEBOUNCE_MS = process.env.LITE_FLUSH_DEBOUNCE_MS
  ? Math.max(50, Math.min(10_000, Number(process.env.LITE_FLUSH_DEBOUNCE_MS) || 350))
  : null;
const LEADERBOARD_CACHE_TTL_MS = Math.max(
  0,
  Math.min(30_000, Number(process.env.LITE_LEADERBOARD_TTL_MS ?? 3_000) || 3_000),
);
const STAT_RECHECK_MS = 1_000;
const DB_SECTIONS = ["users", "letters", "profiles", "operations", "santaGroups"] as const;
const STREAM_CHUNK_BYTES = 128 * 1024;
const STREAM_YIELD_EVERY = 250;
const MAX_NETWORK_CACHE_SIZE = 50_000;
const dbCache = new Map<string, DbCacheEntry>();
interface GraphIndex {
  networkCounts: Map<number, number>;
  inDegree: Map<number, number> | null;
  friendLookup: Map<string, Map<number, StoredFriend>>;
}

const graphIndexes = new WeakMap<ReferralDb, GraphIndex>();
let exitHooksRegistered = false;

function invalidateNetworkGraphCache(db: ReferralDb): void {
  graphIndexes.delete(db);
}

function getGraphIndex(db: ReferralDb): GraphIndex {
  let idx = graphIndexes.get(db);
  if (!idx) {
    idx = {
      networkCounts: new Map<number, number>(),
      inDegree: null,
      friendLookup: new Map<string, Map<number, StoredFriend>>(),
    };
    graphIndexes.set(db, idx);
  }
  return idx;
}

function ensureInDegree(db: ReferralDb, idx: GraphIndex): { map: Map<number, number>; initialized: boolean } {
  if (idx.inDegree) return { map: idx.inDegree, initialized: false };
  const map = new Map<number, number>();
  for (const list of Object.values(db.users)) {
    for (let i = 0; i < list.length; i++) {
      const id = list[i]!.tgId;
      map.set(id, (map.get(id) ?? 0) + 1);
    }
  }
  idx.inDegree = map;
  return { map, initialized: true };
}

function findDirectFriend(db: ReferralDb, ownerKey: string, friendTgId: number): StoredFriend | undefined {
  const list = db.users[ownerKey];
  if (!list || list.length === 0) return undefined;
  const idx = getGraphIndex(db);
  let byId = idx.friendLookup.get(ownerKey);
  if (!byId || byId.size !== list.length) {
    byId = new Map<number, StoredFriend>();
    for (let i = 0; i < list.length; i++) {
      const f = list[i]!;
      byId.set(f.tgId, f);
    }
    idx.friendLookup.set(ownerKey, byId);
  }
  return byId.get(friendTgId);
}

function recordDirectEdgeInIndex(db: ReferralDb, inviterTgId: number, friend: StoredFriend): void {
  const idx = getGraphIndex(db);
  const ownerKey = String(inviterTgId);
  const byId = idx.friendLookup.get(ownerKey);
  if (byId) byId.set(friend.tgId, friend);

  const { map: inDeg, initialized } = ensureInDegree(db, idx);
  const nextDeg = initialized ? (inDeg.get(friend.tgId) ?? 1) : (inDeg.get(friend.tgId) ?? 0) + 1;
  inDeg.set(friend.tgId, nextDeg);

  // Fast O(depth) exact update when attaching a brand-new leaf along a verified single-parent tree path
  const isLeaf = (db.users[String(friend.tgId)]?.length ?? 0) === 0;
  if (nextDeg !== 1 || !isLeaf) {
    idx.networkCounts.clear();
    return;
  }

  let cursor = inviterTgId;
  const seen = new Set<number>([friend.tgId, inviterTgId]);
  for (let depth = 1; depth <= MAX_REFERRAL_DEPTH; depth++) {
    if (depth >= 2) {
      const prev = idx.networkCounts.get(cursor);
      if (prev !== undefined) idx.networkCounts.set(cursor, prev + 1);
    }
    const deg = inDeg.get(cursor) ?? 0;
    if (deg === 0) break;
    if (deg > 1) {
      idx.networkCounts.clear();
      return;
    }
    const parent = db.profiles?.[String(cursor)]?.referredByTgId;
    if (!parent || parent <= 0 || seen.has(parent) || !findDirectFriend(db, String(parent), cursor)) {
      idx.networkCounts.clear();
      return;
    }
    seen.add(parent);
    cursor = parent;
  }
}

export function getStoreVersion(): number {
  return getCacheEntry().version;
}

function writeDbFileStreamingSync(targetPath: string, db: ReferralDb): void {
  const fd = fs.openSync(targetPath, "w");
  let buf = `{"version":${JSON.stringify(db.version)}`;
  try {
    for (const section of DB_SECTIONS) {
      buf += `,"${section}":{`;
      const record = db[section] as Record<string, unknown> | undefined;
      if (record) {
        const keys = Object.keys(record);
        let first = true;
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i]!;
          const val = record[k];
          if (val === undefined) continue;
          buf += `${first ? "" : ","}${JSON.stringify(k)}:${JSON.stringify(val)}`;
          first = false;
          if (buf.length >= STREAM_CHUNK_BYTES) {
            fs.writeSync(fd, buf, null, "utf8");
            buf = "";
          }
        }
      }
      buf += "}";
    }
    buf += "}";
    if (buf.length > 0) fs.writeSync(fd, buf, null, "utf8");
  } finally {
    fs.closeSync(fd);
  }
}

function writeStreamChunk(stream: fs.WriteStream, chunk: string): Promise<void> {
  if (stream.write(chunk, "utf8")) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const onDrain = () => {
      stream.off("error", onError);
      resolve();
    };
    const onError = (err: Error) => {
      stream.off("drain", onDrain);
      reject(err);
    };
    stream.once("drain", onDrain);
    stream.once("error", onError);
  });
}

async function writeDbFileStreamingAsync(targetPath: string, db: ReferralDb): Promise<void> {
  const stream = fs.createWriteStream(targetPath, { encoding: "utf8", highWaterMark: 256 * 1024 });
  const finished = new Promise<void>((resolve, reject) => {
    stream.once("finish", resolve);
    stream.once("error", reject);
  });
  let opsSinceYield = 0;
  let buf = `{"version":${JSON.stringify(db.version)}`;
  try {
    for (const section of DB_SECTIONS) {
      buf += `,"${section}":{`;
      const record = db[section] as Record<string, unknown> | undefined;
      if (record) {
        const keys = Object.keys(record);
        let first = true;
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i]!;
          const val = record[k];
          if (val === undefined) continue;
          buf += `${first ? "" : ","}${JSON.stringify(k)}:${JSON.stringify(val)}`;
          first = false;
          if (buf.length >= STREAM_CHUNK_BYTES) {
            await writeStreamChunk(stream, buf);
            buf = "";
          }
          opsSinceYield += 1;
          if (opsSinceYield >= STREAM_YIELD_EVERY) {
            opsSinceYield = 0;
            await new Promise<void>((r) => setImmediate(r));
          }
        }
      }
      buf += "}";
    }
    buf += "}";
    if (buf.length > 0) await writeStreamChunk(stream, buf);
    stream.end();
    await finished;
  } catch (err) {
    stream.destroy();
    await finished.catch(() => undefined);
    throw err;
  }
}

function computeFlushDelayMs(entry: DbCacheEntry): number {
  if (EXPLICIT_FLUSH_DEBOUNCE_MS !== null) return EXPLICIT_FLUSH_DEBOUNCE_MS;
  if (entry.writesPending >= 15 || Object.keys(entry.db.profiles ?? {}).length >= 5_000) {
    return 1_500;
  }
  return 350;
}

function isSyncFlushMode(): boolean {
  return process.env.NODE_ENV === "test" || Boolean(process.env.VITEST) || process.env.LITE_SYNC_WRITE === "1";
}

function emptyDb(): ReferralDb {
  return { version: 2, users: {}, letters: {}, profiles: {}, operations: {}, santaGroups: {} };
}

function statFileSig(filePath: string): string | null {
  try {
    const st = fs.statSync(filePath);
    return `${st.mtimeMs}:${st.size}`;
  } catch {
    return null;
  }
}

function writeSnapshotSync(entry: DbCacheEntry): void {
  const { filePath, db } = entry;
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    // Stream entry-by-entry to avoid contiguous V8 string allocation limits on huge datasets
    writeDbFileStreamingSync(tmpPath, db);
    try {
      fs.renameSync(tmpPath, filePath);
    } catch {
      writeDbFileStreamingSync(filePath, db);
      fs.rmSync(tmpPath, { force: true });
    }
    entry.dirty = false;
    entry.flushPending = false;
    entry.writesPending = 0;
    entry.lastStatSig = statFileSig(filePath);
    entry.lastStatCheckedAt = Date.now();
  } catch {
    fs.rmSync(tmpPath, { force: true });
  }
}

async function flushEntryAsync(entry: DbCacheEntry): Promise<void> {
  if (entry.flushing) {
    entry.flushPending = true;
    return;
  }
  entry.flushing = true;
  try {
    while (entry.dirty || entry.flushPending) {
      entry.dirty = false;
      entry.flushPending = false;
      entry.writesPending = 0;
      const { filePath } = entry;
      const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
      try {
        await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
        await writeDbFileStreamingAsync(tmpPath, entry.db);
        try {
          await fs.promises.rename(tmpPath, filePath);
        } catch {
          await writeDbFileStreamingAsync(filePath, entry.db);
          await fs.promises.rm(tmpPath, { force: true }).catch(() => undefined);
        }
        entry.lastStatSig = statFileSig(filePath);
        entry.lastStatCheckedAt = Date.now();
      } catch {
        // Restore dirty flag so the next write retries persistence
        entry.dirty = true;
        await fs.promises.rm(tmpPath, { force: true }).catch(() => undefined);
        break;
      }
      if (entry.dirty || entry.flushPending) {
        await new Promise<void>((r) => {
          const t = setTimeout(r, computeFlushDelayMs(entry));
          t.unref?.();
        });
      }
    }
  } finally {
    entry.flushing = false;
  }
}

export function flushReferralStoreSync(): void {
  for (const entry of dbCache.values()) {
    if (entry.timer) {
      clearTimeout(entry.timer);
      entry.timer = null;
    }
    if (entry.dirty || entry.flushPending) {
      writeSnapshotSync(entry);
    }
  }
}

function ensureExitHooks(): void {
  if (exitHooksRegistered) return;
  exitHooksRegistered = true;
  process.once("beforeExit", flushReferralStoreSync);
  process.once("exit", flushReferralStoreSync);
}

function getCacheEntry(): DbCacheEntry {
  const filePath = getDbFilePath();
  const now = Date.now();
  const cached = dbCache.get(filePath);
  const syncMode = isSyncFlushMode();

  if (cached) {
    if (cached.dirty || cached.flushing || (!syncMode && now - cached.lastStatCheckedAt < STAT_RECHECK_MS)) {
      return cached;
    }
    const sig = statFileSig(filePath);
    cached.lastStatCheckedAt = now;
    if (sig === cached.lastStatSig) {
      return cached;
    }
    if (sig === null) {
      cached.db = emptyDb();
      cached.version += 1;
      cached.lastStatSig = null;
      cached.leaderboardRows = null;
      cached.leaderboardComputedAt = 0;
      cached.statsValue = null;
      cached.statsComputedAt = 0;
      return cached;
    }
  }

  let db: ReferralDb = emptyDb();
  let mutated = false;
  let sig: string | null = null;
  try {
    sig = statFileSig(filePath);
    if (sig !== null) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf8")) as ReferralDb;
      const res = normalizeAndMigrateDb(parsed);
      db = res.db;
      mutated = res.mutated;
    }
  } catch {
    // Fallback to empty db on corrupted JSON
  }

  const entry: DbCacheEntry = cached ?? {
    filePath,
    db,
    version: 0,
    dirty: false,
    flushing: false,
    flushPending: false,
    writesPending: 0,
    timer: null,
    lastStatSig: sig,
    lastStatCheckedAt: now,
    leaderboardVersion: -1,
    leaderboardComputedAt: 0,
    leaderboardRows: null,
    statsVersion: -1,
    statsComputedAt: 0,
    statsValue: null,
  };
  entry.db = db;
  entry.version += 1;
  entry.lastStatSig = sig;
  entry.lastStatCheckedAt = now;
  entry.leaderboardRows = null;
  entry.leaderboardComputedAt = 0;
  entry.statsValue = null;
  entry.statsComputedAt = 0;
  invalidateNetworkGraphCache(db);
  dbCache.set(filePath, entry);

  // Cap distinct DB paths cached (relevant mainly in long-running multi-file test suites)
  if (dbCache.size > 8) {
    for (const [k, v] of dbCache) {
      if (k !== filePath && !v.dirty && !v.flushing) {
        if (v.timer) clearTimeout(v.timer);
        dbCache.delete(k);
        if (dbCache.size <= 8) break;
      }
    }
  }

  if (mutated) saveDb(db);
  return entry;
}

function loadDb(): ReferralDb {
  return getCacheEntry().db;
}

function saveDb(db: ReferralDb): void {
  const filePath = getDbFilePath();
  let entry = dbCache.get(filePath);
  if (!entry) {
    entry = {
      filePath,
      db,
      version: 0,
      dirty: false,
      flushing: false,
      flushPending: false,
      writesPending: 0,
      timer: null,
      lastStatSig: null,
      lastStatCheckedAt: Date.now(),
      leaderboardVersion: -1,
      leaderboardComputedAt: 0,
      leaderboardRows: null,
      statsVersion: -1,
      statsComputedAt: 0,
      statsValue: null,
    };
    dbCache.set(filePath, entry);
  } else {
    entry.db = db;
  }
  entry.version += 1;
  entry.dirty = true;
  entry.writesPending += 1;

  if (isSyncFlushMode()) {
    entry.leaderboardRows = null;
    entry.statsValue = null;
    writeSnapshotSync(entry);
    return;
  }

  ensureExitHooks();
  if (entry.flushing) {
    entry.flushPending = true;
    return;
  }
  if (!entry.timer) {
    const target = entry;
    target.timer = setTimeout(() => {
      target.timer = null;
      void flushEntryAsync(target);
    }, computeFlushDelayMs(target));
    target.timer.unref?.();
  }
}

export function encodeMiniReferral(data: {
  tgId: number;
  name: string;
  countryCode?: string;
  countryIdx?: number;
  deckSeed: number;
  answers: number[];
}): string {
  const rawName = Buffer.from(data.name.trim().slice(0, 12), "utf8");
  let cut = Math.min(16, rawName.length);
  // Avoid cutting inside a multi-byte UTF-8 sequence
  while (cut > 0 && cut < rawName.length && (rawName[cut]! & 0xc0) === 0x80) {
    cut -= 1;
  }
  const nameBytes = rawName.subarray(0, cut);
  // protocol v3: 16-bit deckSeed (0..65535), mirrors miniapp referralCodec
  const buf = Buffer.alloc(12 + nameBytes.length);
  buf[0] = 3;
  const seed = ((Math.floor(data.deckSeed) % 65536) + 65536) % 65536;
  const cIdx =
    typeof data.countryIdx === "number"
      ? Math.max(0, Math.min(7, data.countryIdx))
      : countryCodeToIdx(data.countryCode ?? "UZ");
  buf[1] = cIdx & 0x07;
  buf[2] = (seed >> 8) & 0xff;
  buf[3] = seed & 0xff;

  let packed = 0;
  for (let i = 0; i < 8; i++) {
    const ans = (data.answers[i] ?? 0) & 0x03;
    packed |= ans << (i * 2);
  }
  buf[4] = packed & 0xff;
  buf[5] = (packed >> 8) & 0xff;

  let idVal = Math.max(0, Math.floor(data.tgId));
  for (let b = 11; b >= 6; b--) {
    buf[b] = idVal % 256;
    idVal = Math.floor(idVal / 256);
  }
  nameBytes.copy(buf, 12);
  return `r_${buf.toString("base64url")}`;
}

export function decodeMiniReferral(param: string): EncodedMiniReferral | null {
  if (!param.startsWith("r_")) return null;
  try {
    const raw = param.slice(2).replace(/-/g, "+").replace(/_/g, "/");
    const padded = raw + "===".slice((raw.length + 3) % 4);
    const buf = Buffer.from(padded, "base64");
    if (buf[0] === 3) {
      if (buf.length < 13) return null;
      const countryIdx3 = buf[1]! & 0x07;
      const deckSeed3 = (buf[2]! << 8) | buf[3]!;
      const packed3 = buf[4]! | (buf[5]! << 8);
      const answers3: number[] = [];
      for (let i = 0; i < 8; i++) answers3.push((packed3 >> (i * 2)) & 0x03);
      let tgId3 = 0;
      for (let b = 6; b <= 11; b++) tgId3 = tgId3 * 256 + buf[b]!;
      const name3 = buf.subarray(12).toString("utf8").trim() || "Do'st";
      return { tgId: tgId3, name: name3, countryIdx: countryIdx3, deckSeed: deckSeed3, answers: answers3 };
    }
    if (buf.length < 11 || buf[0] !== 1) return null;
    const deckSeed = buf[1]! & 0x1f;
    const countryIdx = (buf[1]! >> 5) & 0x07;
    const packed = buf[2]! | (buf[3]! << 8);
    const answers: number[] = [];
    for (let i = 0; i < 8; i++) {
      answers.push((packed >> (i * 2)) & 0x03);
    }
    let tgId = 0;
    for (let b = 4; b <= 9; b++) {
      tgId = tgId * 256 + buf[b]!;
    }
    const name = buf.subarray(10).toString("utf8").trim() || "Do'st";
    return { tgId, name, countryIdx, deckSeed, answers };
  } catch {
    return null;
  }
}

function countNetworkDescendants(db: ReferralDb, rootTgId: number): number {
  const cache = getGraphIndex(db).networkCounts;
  const hit = cache.get(rootTgId);
  if (hit !== undefined) return hit;

  const directList = db.users[String(rootTgId)] ?? [];
  if (directList.length === 0) {
    if (cache.size < MAX_NETWORK_CACHE_SIZE) cache.set(rootTgId, 0);
    return 0;
  }

  const visited = new Set<number>([rootTgId]);
  const queueTgId: number[] = [];
  const queueDepth: number[] = [];
  for (let i = 0; i < directList.length; i++) {
    const id = directList[i]!.tgId;
    if (visited.has(id)) continue;
    visited.add(id);
    queueTgId.push(id);
    queueDepth.push(1);
  }

  let head = 0;
  let networkCount = 0;
  while (head < queueTgId.length) {
    const currentId = queueTgId[head]!;
    const currentDepth = queueDepth[head]!;
    head += 1;
    if (currentDepth >= MAX_REFERRAL_DEPTH) continue;
    const children = db.users[String(currentId)];
    if (!children || children.length === 0) continue;
    const nextDepth = currentDepth + 1;
    for (let i = 0; i < children.length; i++) {
      const childId = children[i]!.tgId;
      if (childId <= 0 || visited.has(childId)) continue;
      visited.add(childId);
      networkCount += 1;
      queueTgId.push(childId);
      queueDepth.push(nextDepth);
    }
  }

  if (cache.size >= MAX_NETWORK_CACHE_SIZE) cache.clear();
  cache.set(rootTgId, networkCount);
  return networkCount;
}

export function computeProgressionFromFriends(
  directFriends: StoredFriend[],
  networkFriendsCount = 0,
): ProgressionSummary {
  const directFriendsCount = directFriends.length;
  const friendsCount = directFriendsCount + Math.max(0, networkFriendsCount);
  const stage = friendsCount >= 15 ? 4 : friendsCount >= 10 ? 3 : friendsCount >= 5 ? 2 : friendsCount >= 3 ? 1 : 0;
  const labelsUz = ["Nihol Archa", "O'sayotgan Archa", "Bezakli Archa", "Shohona Archa", "Bayram Xorovodi"];
  const labelsRu = ["Молодая ёлочка", "Растущая ёлка", "Нарядная ёлка", "Королевская ёлка", "Праздничный хоровод"];
  const nextMilestone = friendsCount < 3 ? 3 : friendsCount < 5 ? 5 : friendsCount < 10 ? 10 : friendsCount < 15 ? 15 : 20;

  const answeredList = directFriends.filter((f) => Boolean(f.answered));
  const answeredCount = answeredList.length;
  let averageScore = 0;
  let averagePercent = 0;
  if (answeredCount > 0) {
    let scoreSum = 0;
    let pctSum = 0;
    for (const f of answeredList) {
      const total = Math.max(1, f.total || 8);
      const clamped = Math.min(total, Math.max(0, f.score));
      scoreSum += clamped;
      pctSum += Math.round((clamped / total) * 100);
    }
    averageScore = Number((scoreSum / answeredCount).toFixed(1));
    averagePercent = Math.round(pctSum / answeredCount);
  }

  return {
    stage,
    labelUz: labelsUz[stage]!,
    labelRu: labelsRu[stage]!,
    friendsCount,
    directFriendsCount,
    networkFriendsCount: Math.max(0, networkFriendsCount),
    answeredCount,
    averageScore,
    averagePercent,
    nextMilestone,
    snowEnabled: true,
    starUnlocked: friendsCount >= 10,
    bonfireUnlocked: friendsCount >= 10,
    danceUnlocked: friendsCount >= 15,
  };
}

export function getUserProfile(
  tgId: number,
  hint?: { name?: string; username?: string; lang?: "uz" | "ru" },
): StoredUserProfile {
  const db = loadDb();
  const existed = Boolean(db.profiles?.[String(tgId)]);
  const profile = ensureProfile(db, tgId, hint);
  if (!existed) saveDb(db);
  return profile;
}

export function touchTelegramUser(
  tgId: number,
  hint: { name?: string; username?: string; lang?: "uz" | "ru" },
): StoredUserProfile {
  const db = loadDb();
  const profile = ensureProfile(db, tgId, hint);
  profile.updatedAt = new Date().toISOString();
  saveDb(db);
  return profile;
}

export function updateUserProfile(
  tgId: number,
  patch: {
    name?: string;
    username?: string;
    lang?: "uz" | "ru";
    onboarded?: boolean;
    countryCode?: string;
    countryLabel?: string;
    countryFlag?: string;
    phone?: string;
  },
): { profile: StoredUserProfile; pointsAwarded: number } {
  const db = loadDb();
  const profile = ensureProfile(db, tgId);
  if (typeof patch.name === "string" && patch.name.trim().length >= 2) {
    profile.name = patch.name.trim().slice(0, 24);
  }
  if (typeof patch.username === "string") {
    profile.username = patch.username.replace(/^@/, "").slice(0, 48) || undefined;
  }
  if (patch.lang === "uz" || patch.lang === "ru") {
    profile.lang = patch.lang;
  }
  if (typeof patch.countryCode === "string" && patch.countryCode.trim().length >= 2) {
    const cc = patch.countryCode.replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 5) || "UZ";
    const meta = defaultCountryMeta(cc);
    profile.countryCode = cc;
    profile.countryLabel = patch.countryLabel?.trim().slice(0, 32) || meta.label;
    profile.countryFlag = patch.countryFlag?.trim().slice(0, 8) || meta.flag;
  } else if (typeof patch.countryLabel === "string" && patch.countryLabel.trim()) {
    profile.countryLabel = patch.countryLabel.trim().slice(0, 32);
  }
  if (typeof patch.phone === "string") {
    const clean = patch.phone.replace(/[^\d+\s()-]/g, "").trim().slice(0, 20);
    profile.phone = clean.replace(/\D/g, "").length >= 7 ? clean : undefined;
  }
  let pointsAwarded = 0;
  if (patch.onboarded) {
    profile.onboarded = true;
    const res = addOperation(db, tgId, {
      dedupeKey: "profile_setup",
      type: "profile_setup",
      titleUz: "Archa profili yaratildi",
      titleRu: "Профиль ёлки создан",
      deltaPoints: 25,
    });
    if (res.applied) pointsAwarded = res.operation.deltaPoints;
  }
  profile.updatedAt = new Date().toISOString();

  // Propagate refreshed display name into inviter lists for consistency
  if (profile.referredByTgId) {
    const list = db.users[String(profile.referredByTgId)];
    const row = list?.find((f) => f.tgId === tgId);
    if (row && profile.name && profile.name !== "Mehmon") {
      row.name = profile.name;
      if (profile.username) row.username = profile.username;
      if (profile.countryCode) row.countryCode = profile.countryCode;
    }
  }

  saveDb(db);
  return { profile, pointsAwarded };
}

export function updateUserTree(
  tgId: number,
  patch: { activeTree?: string; activePresetId?: string; placedOrnaments?: string[] },
): StoredUserProfile {
  const db = loadDb();
  const profile = ensureProfile(db, tgId);
  const direct = db.users[String(tgId)] ?? [];
  const totalFriends = direct.length + countNetworkDescendants(db, tgId);

  if (typeof patch.activeTree === "string" && /^[a-z0-9_-]{2,32}$/i.test(patch.activeTree)) {
    profile.activeTree = patch.activeTree;
  }
  if (typeof patch.activePresetId === "string" && /^[a-z0-9_-]{2,32}$/i.test(patch.activePresetId)) {
    const minNeeded = patch.activePresetId === "royal" ? 5 : patch.activePresetId === "candy" ? 3 : 0;
    if (totalFriends >= minNeeded) {
      profile.activePresetId = patch.activePresetId;
    }
  }
  if (Array.isArray(patch.placedOrnaments)) {
    profile.placedOrnaments = patch.placedOrnaments
      .filter((x): x is string => typeof x === "string" && /^[a-z0-9_-]{1,32}$/i.test(x))
      .slice(0, 20);
  }
  profile.updatedAt = new Date().toISOString();
  saveDb(db);
  return profile;
}

function sanitizeCustomOptions(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const idx = Number(k);
    if (!Number.isInteger(idx) || idx < 0 || idx >= 30) continue;
    if (typeof v !== "string") continue;
    const clean = v.trim().slice(0, 48);
    if (clean.length > 0) out[String(idx)] = clean;
  }
  return out;
}

export function updateUserQuiz(
  tgId: number,
  patch: {
    deckSeed?: number;
    questionCount?: number;
    myAnswers?: number[];
    customOptions?: Record<string, string>;
    selfWordId?: number;
    markSaved?: boolean;
  },
): { profile: StoredUserProfile; pointsAwarded: number } {
  const db = loadDb();
  const profile = ensureProfile(db, tgId);
  if (typeof patch.deckSeed === "number" && Number.isFinite(patch.deckSeed)) {
    profile.deckSeed = ((Math.floor(patch.deckSeed) % 65536) + 65536) % 65536;
  }
  if (typeof patch.questionCount === "number" && Number.isFinite(patch.questionCount)) {
    profile.questionCount = Math.max(5, Math.min(30, Math.floor(patch.questionCount)));
  }
  if (patch.customOptions !== undefined) {
    profile.customOptions = sanitizeCustomOptions(patch.customOptions);
  }
  if (Array.isArray(patch.myAnswers) && patch.myAnswers.length > 0) {
    profile.myAnswers = patch.myAnswers
      .slice(0, 32)
      .map((n, i) => {
        const clamped = Number.isFinite(n) ? Math.max(0, Math.min(4, Math.floor(n))) : 0;
        if (clamped === 4 && !profile.customOptions?.[String(i)]) return 0;
        return clamped;
      });
  }
  if (profile.myAnswers.length < profile.questionCount) {
    const fill = generateDefaultAnswers(profile.deckSeed, profile.questionCount);
    profile.myAnswers = [
      ...profile.myAnswers,
      ...fill.slice(profile.myAnswers.length, profile.questionCount),
    ];
  }
  if (typeof patch.selfWordId === "number" && patch.selfWordId >= 1 && patch.selfWordId <= 40) {
    profile.selfWordId = Math.floor(patch.selfWordId);
  }
  let pointsAwarded = 0;
  if (patch.markSaved) {
    profile.quizSaved = true;
    const res = addOperation(db, tgId, {
      dedupeKey: "quiz_saved",
      type: "quiz_saved",
      titleUz: "Shaxsiy savolnoma saqlandi",
      titleRu: "Личный тест сохранён",
      deltaPoints: 20,
    });
    if (res.applied) pointsAwarded = res.operation.deltaPoints;
  }
  profile.updatedAt = new Date().toISOString();
  saveDb(db);
  return { profile, pointsAwarded };
}

export function getPublicQuizForOwner(
  ownerTgId: number,
  fallback?: EncodedMiniReferral | null,
  viewerTgId?: number,
): {
  ownerTgId: number;
  ownerName: string;
  countryCode: string;
  deckSeed: number;
  questionCount: number;
  answers: number[];
  customOptions: Record<string, string>;
  alreadyAnswered: boolean;
  previousScore: number | null;
  previousTotal: number | null;
} | null {
  const db = loadDb();
  const profile = db.profiles?.[String(ownerTgId)];
  const existingFriend = viewerTgId
    ? (() => {
        const f = findDirectFriend(db, String(ownerTgId), viewerTgId);
        return f && Boolean(f.answered) ? f : undefined;
      })()
    : undefined;

  if (profile && (profile.quizSaved || !fallback)) {
    const count = Math.max(5, Math.min(30, profile.questionCount || profile.myAnswers.length || 8));
    const answers =
      profile.myAnswers.length >= count
        ? profile.myAnswers.slice(0, count)
        : [...profile.myAnswers, ...generateDefaultAnswers(profile.deckSeed, count).slice(profile.myAnswers.length)];
    return {
      ownerTgId,
      ownerName: profile.name !== "Mehmon" ? profile.name : (fallback?.name ?? "Do'stingiz"),
      countryCode: profile.countryCode || (fallback ? countryIdxToCode(fallback.countryIdx) : "UZ"),
      deckSeed: profile.deckSeed,
      questionCount: count,
      answers,
      customOptions: sanitizeCustomOptions(profile.customOptions),
      alreadyAnswered: Boolean(existingFriend),
      previousScore: existingFriend ? existingFriend.score : null,
      previousTotal: existingFriend ? existingFriend.total : null,
    };
  }

  if (fallback && fallback.tgId === ownerTgId) {
    return {
      ownerTgId,
      ownerName: fallback.name,
      countryCode: countryIdxToCode(fallback.countryIdx),
      deckSeed: fallback.deckSeed,
      questionCount: fallback.answers.length || 8,
      answers: fallback.answers,
      customOptions: {},
      alreadyAnswered: Boolean(existingFriend),
      previousScore: existingFriend ? existingFriend.score : null,
      previousTotal: existingFriend ? existingFriend.total : null,
    };
  }

  return null;
}

export function recordReferralVisit(
  inviterTgId: number,
  friendTgId: number,
  friendName: string,
  score = 0,
  total = 8,
  countryCode?: string,
  phone?: string,
  wordId?: number,
  options?: { answered?: boolean; friendUsername?: string; inviterNameHint?: string },
): {
  count: number;
  directCount: number;
  networkCount: number;
  isNew: boolean;
  newlyAnswered: boolean;
  scoreImproved: boolean;
  inviterPointsAwarded: number;
  friendPointsAwarded: number;
  ancestorCredits: AncestorCredit[];
  friends: StoredFriend[];
  progression: ProgressionSummary;
} {
  const db = loadDb();
  const safeTotal = Math.max(1, Math.min(32, Math.floor(total || 8)));
  const safeScore = Math.max(0, Math.min(safeTotal, Math.floor(score || 0)));

  if (inviterTgId <= 0 || friendTgId <= 0 || inviterTgId === friendTgId) {
    const ownList = db.users[String(inviterTgId)] ?? [];
    const net = inviterTgId > 0 ? countNetworkDescendants(db, inviterTgId) : 0;
    const progression = computeProgressionFromFriends(ownList, net);
    return {
      count: progression.friendsCount,
      directCount: progression.directFriendsCount,
      networkCount: progression.networkFriendsCount,
      isNew: false,
      newlyAnswered: false,
      scoreImproved: false,
      inviterPointsAwarded: 0,
      friendPointsAwarded: 0,
      ancestorCredits: [],
      friends: ownList,
      progression,
    };
  }

  const inviterProfile = ensureProfile(db, inviterTgId, {
    name: options?.inviterNameHint,
  });
  const cleanName = friendName.trim().slice(0, 24) || "Do'st";
  const friendProfile = ensureProfile(db, friendTgId, {
    name: cleanName,
    username: options?.friendUsername,
  });

  if (!friendProfile.referredByTgId && !wouldCreateCycle(db, inviterTgId, friendTgId)) {
    friendProfile.referredByTgId = inviterTgId;
  }

  const key = String(inviterTgId);
  const list = db.users[key] ?? [];
  const existing = findDirectFriend(db, key, friendTgId);
  const cleanCc = countryCode ? countryCode.replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 5) : undefined;
  const digits = phone ? phone.replace(/\D/g, "").slice(0, 15) : "";
  const cleanPhone = digits.length >= 7 ? `+${digits}` : undefined;
  const cleanWordId =
    wordId && Number.isFinite(wordId) && wordId >= 1 && wordId <= 40 ? Math.floor(wordId) : undefined;
  const cleanWordLabel = getWordLabel(cleanWordId, "uz");
  const isAnswered =
    typeof options?.answered === "boolean"
      ? options.answered
      : Boolean(safeScore > 0 || cleanWordId);

  let isNew = false;
  let newlyAnswered = false;
  let scoreImproved = false;
  let inviterPointsAwarded = 0;
  let friendPointsAwarded = 0;
  const ancestorCredits: AncestorCredit[] = [];
  const nowIso = new Date().toISOString();

  if (existing) {
    const prevAnswered = Boolean(existing.answered);
    const prevScore = prevAnswered ? Math.max(0, existing.score) : 0;
    if (isAnswered) {
      if (!prevAnswered) {
        newlyAnswered = true;
        existing.answered = true;
        existing.score = safeScore;
        existing.total = safeTotal;
        existing.answeredAt = nowIso;
      } else {
        existing.total = safeTotal;
        if (safeScore > prevScore) {
          scoreImproved = true;
          existing.score = safeScore;
          existing.answeredAt = nowIso;
        }
      }
      const deltaScore = Math.max(0, existing.score - prevScore);
      if (newlyAnswered || scoreImproved) {
        const bonus = deltaScore * 5;
        if (bonus > 0) {
          const pct = Math.round((existing.score / safeTotal) * 100);
          const opRes = addOperation(db, inviterTgId, {
            type: "quiz_guessed",
            titleUz: `${cleanName} savollaringizdan ${existing.score}/${safeTotal} (${pct}%) topdi`,
            titleRu: `${cleanName} ответил(а) на ${existing.score}/${safeTotal} (${pct}%)`,
            deltaPoints: bonus,
          });
          if (opRes.applied) inviterPointsAwarded += opRes.operation.deltaPoints;
        }
      }
    }
    if (cleanCc) existing.countryCode = cleanCc;
    if (cleanPhone) existing.phone = cleanPhone;
    if (cleanWordId) {
      existing.wordId = cleanWordId;
      existing.wordLabel = cleanWordLabel;
    }
    if (options?.friendUsername) existing.username = options.friendUsername.replace(/^@/, "");
    existing.name = cleanName || existing.name;
  } else {
    isNew = true;
    newlyAnswered = isAnswered;
    list.push({
      tgId: friendTgId,
      name: cleanName,
      ...(options?.friendUsername ? { username: options.friendUsername.replace(/^@/, "") } : {}),
      score: isAnswered ? safeScore : 0,
      total: safeTotal,
      answered: isAnswered,
      ...(cleanWordId ? { wordId: cleanWordId, wordLabel: cleanWordLabel } : {}),
      ...(cleanCc ? { countryCode: cleanCc } : {}),
      ...(cleanPhone ? { phone: cleanPhone } : {}),
      joinedAt: nowIso,
      ...(isAnswered ? { answeredAt: nowIso } : {}),
    });
    db.users[key] = list;
    recordDirectEdgeInIndex(db, inviterTgId, list[list.length - 1]!);

    const joinOp = addOperation(db, inviterTgId, {
      dedupeKey: `ref_join_${friendTgId}`,
      type: "referral_join",
      titleUz: `${cleanName} referal havolangizdan kirdi`,
      titleRu: `${cleanName} перешёл(ла) по вашей ссылке`,
      deltaPoints: 50,
    });
    if (joinOp.applied) inviterPointsAwarded += joinOp.operation.deltaPoints;

    if (isAnswered && safeScore > 0) {
      const pct = Math.round((safeScore / safeTotal) * 100);
      const guessOp = addOperation(db, inviterTgId, {
        type: "quiz_guessed",
        titleUz: `${cleanName} savollaringizdan ${safeScore}/${safeTotal} (${pct}%) topdi`,
        titleRu: `${cleanName} ответил(а) на ${safeScore}/${safeTotal} (${pct}%)`,
        deltaPoints: safeScore * 5,
      });
      if (guessOp.applied) inviterPointsAwarded += guessOp.operation.deltaPoints;
    }

    // Credit ancestor chain (multi-level viral referral network, depth 2..15)
    if (friendProfile.referredByTgId === inviterTgId) {
      const visited = new Set<number>([friendTgId, inviterTgId]);
      let ancestorId = inviterProfile.referredByTgId;
      let depth = 2;
      while (ancestorId && ancestorId > 0 && depth <= MAX_REFERRAL_DEPTH) {
        if (visited.has(ancestorId)) break;
        visited.add(ancestorId);
        const reward = depth === 2 ? 25 : 10;
        const ancOp = addOperation(db, ancestorId, {
          dedupeKey: `net_ref_${friendTgId}`,
          type: "network_referral",
          titleUz: `Tarmoq (${depth}-daraja): ${inviterProfile.name} orqali ${cleanName} qo'shildi`,
          titleRu: `Сеть (${depth}-й ур.): ${cleanName} пришёл(ла) через ${inviterProfile.name}`,
          deltaPoints: reward,
        });
        if (ancOp.applied) {
          const ancDirect = db.users[String(ancestorId)] ?? [];
          const ancNet = countNetworkDescendants(db, ancestorId);
          ancestorCredits.push({
            ancestorTgId: ancestorId,
            depth,
            pointsAwarded: ancOp.operation.deltaPoints,
            totalFriendsCount: ancDirect.length + ancNet,
          });
        }
        ancestorId = db.profiles?.[String(ancestorId)]?.referredByTgId;
        depth += 1;
      }
    }
  }

  if (isAnswered) {
    const fOp = addOperation(db, friendTgId, {
      dedupeKey: `quiz_done_${inviterTgId}`,
      type: "quiz_completed",
      titleUz: `${inviterProfile.name !== "Mehmon" ? inviterProfile.name : "Do'stingiz"} savollarini yechdingiz (${safeScore}/${safeTotal})`,
      titleRu: `Вы прошли тест ${inviterProfile.name !== "Mehmon" ? inviterProfile.name : "друга"} (${safeScore}/${safeTotal})`,
      deltaPoints: 20 + safeScore * 2,
    });
    if (fOp.applied) friendPointsAwarded = fOp.operation.deltaPoints;
  }

  db.users[key] = list;
  saveDb(db);

  const networkCount = countNetworkDescendants(db, inviterTgId);
  const progression = computeProgressionFromFriends(list, networkCount);
  return {
    count: progression.friendsCount,
    directCount: progression.directFriendsCount,
    networkCount: progression.networkFriendsCount,
    isNew,
    newlyAnswered,
    scoreImproved,
    inviterPointsAwarded,
    friendPointsAwarded,
    ancestorCredits,
    friends: list,
    progression,
  };
}

export function saveBotLetter(
  ownerTgId: number,
  fromTgId: number,
  fromName: string,
  text: string,
  options?: {
    hintType?: LetterHintType;
    hintText?: string | null;
    isSelfNote?: boolean;
  },
): { count: number; letter: StoredBotLetter; receiverPoints: number; senderPoints: number } {
  const db = loadDb();
  if (!db.letters) db.letters = {};
  const key = String(ownerTgId);
  const list = db.letters[key] ?? [];
  const isSelf = Boolean(options?.isSelfNote || ownerTgId === fromTgId);
  const hintType: LetterHintType = options?.hintType ?? (isSelf ? "named" : "anonymous");
  const cleanSender = fromName.trim().slice(0, 32) || "Sirli do'st";
  const letter: StoredBotLetter = {
    id: `${Date.now().toString(36).slice(-4)}${Math.random().toString(36).slice(2, 4)}`,
    fromTgId,
    fromName: cleanSender,
    text: text.trim().slice(0, 800),
    hintType,
    hintText: options?.hintText?.trim().slice(0, 24) || null,
    isSelfNote: isSelf,
    replyText: null,
    guessAttemptsLeft: isSelf ? 0 : 2,
    guessedCorrectly: isSelf,
    revealedName: isSelf || hintType === "named" ? cleanSender : null,
    createdAt: new Date().toISOString(),
  };
  list.unshift(letter);
  db.letters[key] = list.slice(0, 100);

  let receiverPoints = 0;
  let senderPoints = 0;
  if (isSelf) {
    const r = addOperation(db, ownerTgId, {
      type: "letter_sent",
      titleUz: "O'zingizga 2027-yil maktubi muhrlandi",
      titleRu: "Письмо себе на 2027 год запечатано",
      deltaPoints: 10,
    });
    if (r.applied) senderPoints = r.operation.deltaPoints;
  } else {
    const rRecv = addOperation(db, ownerTgId, {
      type: "letter_received",
      titleUz: "Yangi sirli 2027 maktubi keldi",
      titleRu: "Получено новое тайное письмо 2027",
      deltaPoints: 15,
    });
    if (rRecv.applied) receiverPoints = rRecv.operation.deltaPoints;
    const ownerProfile = ensureProfile(db, ownerTgId);
    const rSend = addOperation(db, fromTgId, {
      type: "letter_sent",
      titleUz: `${ownerProfile.name !== "Mehmon" ? ownerProfile.name : "Do'stingiz"}ga sirli maktub yuborildi`,
      titleRu: `Отправлено тайное письмо для ${ownerProfile.name !== "Mehmon" ? ownerProfile.name : "друга"}`,
      deltaPoints: 10,
    });
    if (rSend.applied) senderPoints = rSend.operation.deltaPoints;
  }

  saveDb(db);
  return { count: db.letters[key]!.length, letter, receiverPoints, senderPoints };
}

export function guessLetterAuthor(
  ownerTgId: number,
  capsuleId: string,
  candidateTgId: number,
): { ok: true; correct: boolean; attemptsLeft: number; revealedName: string | null } | { ok: false; error: string } {
  const db = loadDb();
  const list = db.letters?.[String(ownerTgId)] ?? [];
  const letter = list.find((l) => l.id === capsuleId);
  if (!letter) return { ok: false, error: "Maktub topilmadi" };
  if (letter.guessedCorrectly) {
    return { ok: true, correct: true, attemptsLeft: 0, revealedName: letter.revealedName ?? letter.fromName };
  }
  const left = letter.guessAttemptsLeft ?? 2;
  if (left <= 0) {
    return { ok: false, error: "Urinishlar tugagan" };
  }
  const correct = letter.fromTgId === candidateTgId;
  if (correct) {
    letter.guessedCorrectly = true;
    letter.guessAttemptsLeft = 0;
    letter.revealedName = letter.fromName;
    addOperation(db, ownerTgId, {
      dedupeKey: `letter_guess_${capsuleId}`,
      type: "letter_guessed",
      titleUz: `Sirli maktub muallifini topdingiz: ${letter.fromName}`,
      titleRu: `Вы угадали автора тайного письма: ${letter.fromName}`,
      deltaPoints: 25,
    });
  } else {
    letter.guessAttemptsLeft = Math.max(0, left - 1);
  }
  saveDb(db);
  return {
    ok: true,
    correct,
    attemptsLeft: letter.guessAttemptsLeft,
    revealedName: letter.revealedName ?? null,
  };
}

export function replyToBotLetter(
  ownerTgId: number,
  capsuleId: string,
  replyText: string,
): { ok: true; letter: StoredBotLetter; ownerName: string } | { ok: false; error: string } {
  const db = loadDb();
  const list = db.letters?.[String(ownerTgId)] ?? [];
  const letter = list.find((l) => l.id === capsuleId);
  if (!letter) return { ok: false, error: "Maktub topilmadi" };
  if (Date.now() < NEW_YEAR_UNLOCK_MS && !letter.isSelfNote) {
    return { ok: false, error: "Maktublar 1-yanvar 00:00 da ochiladi" };
  }
  letter.replyText = replyText.trim().slice(0, 500);
  const owner = ensureProfile(db, ownerTgId);
  saveDb(db);
  return { ok: true, letter, ownerName: owner.name };
}

export function claimHourlyGiftForUser(tgId: number): {
  ok: boolean;
  pointsEarned: number;
  cooldownLeftMs: number;
  unlockedClue: StoredClue | null;
  profile: StoredUserProfile;
} {
  const db = loadDb();
  const profile = ensureProfile(db, tgId);
  const now = Date.now();
  if (profile.lastHourlyClaimAt && now - profile.lastHourlyClaimAt < HOURLY_COOLDOWN_MS) {
    return {
      ok: false,
      pointsEarned: 0,
      cooldownLeftMs: HOURLY_COOLDOWN_MS - (now - profile.lastHourlyClaimAt),
      unlockedClue: null,
      profile,
    };
  }
  const isGolden = Boolean(profile.goldenBoostUntil && profile.goldenBoostUntil > now);
  const nextStreak = profile.lastHourlyClaimAt ? profile.streak + 1 : 1;
  const basePts = 25 + Math.min(25, nextStreak * 5);
  const pointsEarned = isGolden ? basePts * 2 : basePts;

  const letters = db.letters?.[String(tgId)] ?? [];
  const sealed = letters.filter((l) => !l.isSelfNote);
  let unlockedClue: StoredClue | null = null;
  if (sealed.length > 0) {
    const target = sealed[profile.revealedClues.length % sealed.length]!;
    const tpl = CLUE_TEMPLATES[profile.revealedClues.length % CLUE_TEMPLATES.length]!;
    const firstChar = target.fromName.trim().slice(0, 1);
    unlockedClue = {
      id: `clue_${now}`,
      capsuleId: target.id,
      textUz:
        profile.revealedClues.length % CLUE_TEMPLATES.length === 2 && firstChar
          ? `Muallif ismining bosh harfi: «${firstChar.toUpperCase()}...»`
          : tpl.textUz,
      textRu:
        profile.revealedClues.length % CLUE_TEMPLATES.length === 2 && firstChar
          ? `Первая буква имени автора: «${firstChar.toUpperCase()}...»`
          : tpl.textRu,
      unlockedAt: now,
    };
    profile.revealedClues = [unlockedClue, ...profile.revealedClues].slice(0, 12);
  }

  profile.streak = nextStreak;
  profile.lastHourlyClaimAt = now;
  if (nextStreak === 1 || nextStreak % 2 === 0) {
    profile.goldenBoostUntil = now + 2 * HOURLY_COOLDOWN_MS;
  }

  addOperation(db, tgId, {
    type: "hourly_gift",
    titleUz: `Soatlik sirli sovg'a (seriya ${nextStreak}${isGolden ? ", 2X" : ""})`,
    titleRu: `Часовой сюрприз (серия ${nextStreak}${isGolden ? ", 2X" : ""})`,
    deltaPoints: pointsEarned,
  });
  saveDb(db);
  return { ok: true, pointsEarned, cooldownLeftMs: HOURLY_COOLDOWN_MS, unlockedClue, profile };
}

export function triggerSparkForUser(tgId: number): {
  pointsEarned: number;
  cooldownLeftMs: number;
  profile: StoredUserProfile;
} {
  const db = loadDb();
  const profile = ensureProfile(db, tgId);
  const now = Date.now();
  if (profile.lastSparkAt && now - profile.lastSparkAt < SPARK_COOLDOWN_MS) {
    return {
      pointsEarned: 0,
      cooldownLeftMs: SPARK_COOLDOWN_MS - (now - profile.lastSparkAt),
      profile,
    };
  }
  const isGolden = Boolean(profile.goldenBoostUntil && profile.goldenBoostUntil > now);
  const pointsEarned = isGolden ? 20 : 10;
  profile.lastSparkAt = now;
  addOperation(db, tgId, {
    type: "tree_spark",
    titleUz: `Archa uchqunlari yoqildi${isGolden ? " (2X)" : ""}`,
    titleRu: `Зажжены огни ёлки${isGolden ? " (2X)" : ""}`,
    deltaPoints: pointsEarned,
  });
  saveDb(db);
  return { pointsEarned, cooldownLeftMs: SPARK_COOLDOWN_MS, profile };
}

export function recordCardCreatedForUser(
  tgId: number,
  recipientLabel: string,
  count = 1,
): { pointsEarned: number; profile: StoredUserProfile } {
  const db = loadDb();
  const profile = ensureProfile(db, tgId);
  const today = new Date().toISOString().slice(0, 10);
  if (profile.cardRewardDay !== today) {
    profile.cardRewardDay = today;
    profile.cardRewardCountToday = 0;
  }
  const safeCount = Math.max(1, Math.min(10, Math.floor(count)));
  const remaining = Math.max(0, 5 - (profile.cardRewardCountToday ?? 0));
  const rewarded = Math.min(safeCount, remaining);
  const pointsEarned = rewarded * 10;
  profile.cardRewardCountToday = (profile.cardRewardCountToday ?? 0) + rewarded;

  const cleanLabel = recipientLabel.trim().slice(0, 32) || "Do'stim";
  addOperation(db, tgId, {
    type: "card_created",
    titleUz:
      safeCount > 1
        ? `${safeCount} ta tabriknoma yaratildi`
        : `${cleanLabel} uchun tabriknoma yaratildi`,
    titleRu:
      safeCount > 1
        ? `Создано ${safeCount} открыток`
        : `Создана открытка для ${cleanLabel}`,
    deltaPoints: pointsEarned,
  });
  saveDb(db);
  return { pointsEarned, profile };
}

export function getBotLetters(ownerTgId: number): StoredBotLetter[] {
  const db = loadDb();
  return db.letters?.[String(ownerTgId)] ?? [];
}

export function getReferralFriends(inviterTgId: number): StoredFriend[] {
  const db = loadDb();
  return db.users[String(inviterTgId)] ?? [];
}

export function getUserOperations(tgId: number, limit = 50): StoredOperation[] {
  const db = loadDb();
  return (db.operations?.[String(tgId)] ?? []).slice(0, limit);
}

export function getUserFullSnapshot(
  tgId: number,
  hint?: { name?: string; username?: string; lang?: "uz" | "ru" },
) {
  const db = loadDb();
  const existed = Boolean(db.profiles?.[String(tgId)]);
  const profile = ensureProfile(db, tgId, hint);
  if (!existed) saveDb(db);

  const directRaw = db.users[String(tgId)] ?? [];
  const directFriends = directRaw.map((f) => ({
    ...f,
    answered: Boolean(f.answered),
    invitedCount: (db.users[String(f.tgId)] ?? []).length,
  }));
  const networkFriendsCount = countNetworkDescendants(db, tgId);
  const progression = computeProgressionFromFriends(directFriends, networkFriendsCount);

  const isMidnightUnlocked = Date.now() >= NEW_YEAR_UNLOCK_MS;
  const lettersRaw = db.letters?.[String(tgId)] ?? [];
  const letters = lettersRaw.map((l) => {
    const canRead = isMidnightUnlocked;
    return {
      capsuleId: l.id,
      hintType: l.hintType ?? ("anonymous" as LetterHintType),
      hintText: l.hintText ?? null,
      senderDisplay: l.revealedName ?? (l.hintType === "named" ? l.fromName : null),
      isSelfNote: Boolean(l.isSelfNote),
      status: canRead ? ("unlocked" as const) : ("sealed" as const),
      deliverAt: new Date(NEW_YEAR_UNLOCK_MS).toISOString(),
      guessAttemptsLeft: l.guessAttemptsLeft ?? 2,
      guessedCorrectly: Boolean(l.guessedCorrectly),
      text: canRead ? l.text : null,
      replyText: l.replyText ?? null,
      createdAt: l.createdAt,
    };
  });

  // Word distribution only from answered votes with a valid wordId
  const wordCounts = new Map<string, number>();
  let totalVotes = 0;
  for (const f of directFriends) {
    if (!f.answered || !f.wordId) continue;
    const lbl = getWordLabel(f.wordId, profile.lang) ?? f.wordLabel;
    if (!lbl) continue;
    wordCounts.set(lbl, (wordCounts.get(lbl) ?? 0) + 1);
    totalVotes += 1;
  }
  const wordDistribution = [...wordCounts.entries()]
    .map(([label, count]) => ({
      label,
      count,
      percentage: Math.round((count / Math.max(1, totalVotes)) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

  const operations = (db.operations?.[String(tgId)] ?? []).slice(0, 50);
  const referrerProfile = profile.referredByTgId
    ? db.profiles?.[String(profile.referredByTgId)]
    : undefined;

  return {
    serverTime: new Date().toISOString(),
    opensAt: new Date(NEW_YEAR_UNLOCK_MS).toISOString(),
    isMidnightUnlocked,
    profile,
    referredBy: referrerProfile
      ? { tgId: referrerProfile.tgId, name: referrerProfile.name }
      : null,
    progression,
    friends: directFriends,
    letters,
    wordDistribution,
    totalWordVotes: totalVotes,
    operations,
  };
}

export function getGlobalLeaderboard(limit = 25): LeaderboardRow[] {
  const entry = getCacheEntry();
  const now = Date.now();
  if (entry.leaderboardRows) {
    const exactFresh = entry.leaderboardVersion === entry.version;
    const burstFresh =
      !isSyncFlushMode() &&
      LEADERBOARD_CACHE_TTL_MS > 0 &&
      entry.leaderboardRows.length >= 100 &&
      now - entry.leaderboardComputedAt < LEADERBOARD_CACHE_TTL_MS;
    if (exactFresh || burstFresh) {
      return entry.leaderboardRows.slice(0, limit);
    }
  }
  const { db } = entry;
  const ids = new Set<number>();
  for (const k of Object.keys(db.profiles ?? {})) {
    const n = Number(k);
    if (n > 0) ids.add(n);
  }
  for (const k of Object.keys(db.users)) {
    const n = Number(k);
    if (n > 0) ids.add(n);
  }
  const rows: LeaderboardRow[] = [];
  for (const tgId of ids) {
    const profile = db.profiles?.[String(tgId)];
    const direct = db.users[String(tgId)] ?? [];
    const network = countNetworkDescendants(db, tgId);
    const prog = computeProgressionFromFriends(direct, network);
    const points = profile?.points ?? 0;
    const name = profile?.name?.trim() || `Foydalanuvchi #${String(tgId).slice(-4)}`;
    if (!profile?.onboarded && prog.friendsCount === 0 && points === 0) continue;
    rows.push({
      tgId,
      name,
      countryCode: profile?.countryCode || "UZ",
      directCount: prog.directFriendsCount,
      networkCount: prog.networkFriendsCount,
      totalFriends: prog.friendsCount,
      points,
      stage: prog.stage,
    });
  }
  rows.sort((a, b) => b.totalFriends - a.totalFriends || b.points - a.points || a.name.localeCompare(b.name));
  entry.leaderboardRows = rows;
  entry.leaderboardVersion = entry.version;
  entry.leaderboardComputedAt = now;
  return rows.slice(0, limit);
}

function generateSantaCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)]!;
  }
  return `QOR-${suffix}`;
}

export function formatSantaGroupForUser(group: StoredSantaGroup, viewerTgId: number) {
  const assignedTgId = group.status === "drawn" ? group.assignments[String(viewerTgId)] : undefined;
  const assignedMember = assignedTgId ? group.members.find((m) => m.tgId === assignedTgId) : undefined;
  return {
    groupId: group.groupId,
    inviteCode: group.inviteCode,
    title: group.title,
    budgetHint: group.budgetHint ?? null,
    isOwner: group.ownerTgId === viewerTgId,
    status: group.status,
    members: group.members.map((m) => ({ userId: String(m.tgId), name: m.name })),
    myAssignedRecipient: assignedMember
      ? { userId: String(assignedMember.tgId), name: assignedMember.name }
      : null,
    qa: group.qa
      .filter((q) => q.fromTgId === viewerTgId || q.toTgId === viewerTgId)
      .slice(-20)
      .map((q) => ({
        id: q.id,
        incoming: q.toTgId === viewerTgId,
        targetRole: q.targetRole,
        text: q.text,
        createdAt: q.createdAt,
      })),
  };
}

export function createSantaGroupLite(
  ownerTgId: number,
  ownerName: string,
  title: string,
  budgetHint?: string,
): StoredSantaGroup {
  const db = loadDb();
  if (!db.santaGroups) db.santaGroups = {};
  let code = generateSantaCode();
  while (db.santaGroups[code]) code = generateSantaCode();
  const group: StoredSantaGroup = {
    groupId: code,
    inviteCode: code,
    title: title.trim().slice(0, 60) || "Do'stlar Qor Bobosi",
    ...(budgetHint?.trim() ? { budgetHint: budgetHint.trim().slice(0, 60) } : {}),
    ownerTgId,
    status: "open",
    members: [{ tgId: ownerTgId, name: ownerName.trim().slice(0, 24) || "Do'st", joinedAt: new Date().toISOString() }],
    assignments: {},
    qa: [],
    createdAt: new Date().toISOString(),
  };
  db.santaGroups[code] = group;
  saveDb(db);
  return group;
}

export function getSantaGroupLite(codeOrId: string): StoredSantaGroup | null {
  const db = loadDb();
  const key = codeOrId.trim().toUpperCase();
  return db.santaGroups?.[key] ?? null;
}

export function joinSantaGroupLite(
  codeOrId: string,
  tgId: number,
  name: string,
): { ok: true; group: StoredSantaGroup } | { ok: false; error: string } {
  const db = loadDb();
  const key = codeOrId.trim().toUpperCase();
  const group = db.santaGroups?.[key];
  if (!group) return { ok: false, error: "Guruh topilmadi" };
  if (!group.members.some((m) => m.tgId === tgId)) {
    if (group.status !== "open") return { ok: false, error: "Bu guruhda qur'a allaqachon tashlangan" };
    if (group.members.length >= 30) return { ok: false, error: "Guruh to'lgan (maks. 30 kishi)" };
    group.members.push({ tgId, name: name.trim().slice(0, 24) || "Do'st", joinedAt: new Date().toISOString() });
    saveDb(db);
  }
  return { ok: true, group };
}

export function drawSantaGroupLite(
  codeOrId: string,
  requesterTgId: number,
): { ok: true; group: StoredSantaGroup } | { ok: false; error: string } {
  const db = loadDb();
  const key = codeOrId.trim().toUpperCase();
  const group = db.santaGroups?.[key];
  if (!group) return { ok: false, error: "Guruh topilmadi" };
  if (group.ownerTgId !== requesterTgId) return { ok: false, error: "Faqat guruh egasi qur'a tashlay oladi" };
  if (group.status === "drawn") return { ok: true, group };
  if (group.members.length < 3) return { ok: false, error: "Qur'a uchun kamida 3 ishtirokchi kerak" };
  const shuffled = [...group.members];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!];
  }
  const assignments: Record<string, number> = {};
  for (let i = 0; i < shuffled.length; i++) {
    assignments[String(shuffled[i]!.tgId)] = shuffled[(i + 1) % shuffled.length]!.tgId;
  }
  group.assignments = assignments;
  group.status = "drawn";
  saveDb(db);
  return { ok: true, group };
}

export function postSantaQaLite(
  codeOrId: string,
  fromTgId: number,
  targetRole: "giver" | "recipient",
  text: string,
): { ok: true; group: StoredSantaGroup; toTgId: number } | { ok: false; error: string } {
  const db = loadDb();
  const key = codeOrId.trim().toUpperCase();
  const group = db.santaGroups?.[key];
  if (!group || group.status !== "drawn") return { ok: false, error: "Guruhda hali qur'a tashlanmagan" };
  let toTgId: number | undefined;
  if (targetRole === "recipient") {
    toTgId = group.assignments[String(fromTgId)];
  } else {
    const entry = Object.entries(group.assignments).find(([, rec]) => rec === fromTgId);
    toTgId = entry ? Number(entry[0]) : undefined;
  }
  if (!toTgId) return { ok: false, error: "Siz bu guruh a'zosi emassiz" };
  group.qa.push({
    id: makeOpId(),
    fromTgId,
    toTgId,
    targetRole,
    text: text.trim().slice(0, 300),
    createdAt: new Date().toISOString(),
  });
  group.qa = group.qa.slice(-100);
  saveDb(db);
  return { ok: true, group, toTgId };
}

export function getStoreStats(): StoreStatsValue {
  const entry = getCacheEntry();
  const now = Date.now();
  if (entry.statsValue) {
    const exactFresh = entry.statsVersion === entry.version;
    const burstFresh =
      !isSyncFlushMode() &&
      LEADERBOARD_CACHE_TTL_MS > 0 &&
      entry.statsValue.usersCount >= 100 &&
      now - entry.statsComputedAt < LEADERBOARD_CACHE_TTL_MS;
    if (exactFresh || burstFresh) {
      return entry.statsValue;
    }
  }
  const { db } = entry;
  const userIds = new Set<string>([...Object.keys(db.profiles ?? {}), ...Object.keys(db.users)]);
  let referralsCount = 0;
  for (const list of Object.values(db.users)) referralsCount += list.length;
  let lettersCount = 0;
  for (const list of Object.values(db.letters ?? {})) lettersCount += list.length;
  const value = { usersCount: userIds.size, referralsCount, lettersCount };
  entry.statsValue = value;
  entry.statsVersion = entry.version;
  entry.statsComputedAt = now;
  return value;
}

export function encodeSyncStartApp(friends: StoredFriend[]): string {
  // Keep URL parameter compact even with many referrals
  const slice = friends.slice(0, 12).map((x) => {
    const row: Array<string | number> = [x.name.slice(0, 10), x.answered ? x.score : -1, x.total || 8];
    if (x.countryCode || x.phone || x.wordId) row.push((x.countryCode ?? "").slice(0, 5));
    if (x.phone || x.wordId) row.push((x.phone ?? "").slice(0, 16));
    if (x.wordId) row.push(x.wordId);
    return row;
  });
  const json = JSON.stringify({ c: friends.length, f: slice });
  return `s_${Buffer.from(json, "utf8").toString("base64url")}`;
}
