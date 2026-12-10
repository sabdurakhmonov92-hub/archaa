import type { LocalQuestion } from "../data/catalog";
import { generateViralDeck } from "../data/questionBank";

export const DECK_SEED_SPACE = 65536;

export function normalizeDeckSeed(seed: number): number {
  if (!Number.isFinite(seed)) return 0;
  return ((Math.floor(seed) % DECK_SEED_SPACE) + DECK_SEED_SPACE) % DECK_SEED_SPACE;
}

export interface ReferralPayload {
  tgId: number;
  name: string;
  countryIdx: number;
  deckSeed: number;
  answers: number[]; // answers (0..3 preset, 4 custom 5th option)
  customOptions?: Record<string, string>;
}

function cleanCustomOptions(raw?: Record<string, string>): Record<string, string> {
  if (!raw) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    const idx = Number(k);
    if (!Number.isInteger(idx) || idx < 0 || idx >= 30 || typeof v !== "string") continue;
    const trimmed = v.trim().slice(0, 48);
    if (trimmed) out[String(idx)] = trimmed;
  }
  return out;
}

const COUNTRY_ORDER = ["UZ", "KZ", "KG", "TJ", "OTHER"] as const;

export function countryCodeToIdx(code: string): number {
  const idx = COUNTRY_ORDER.indexOf(code as (typeof COUNTRY_ORDER)[number]);
  return idx >= 0 ? idx : 4;
}

export function countryIdxToCode(idx: number): string {
  return COUNTRY_ORDER[idx] ?? "OTHER";
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]!);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

export function encodeReferralPayload(data: ReferralPayload): string {
  const custom = cleanCustomOptions(data.customOptions);
  const hasCustom = Object.keys(custom).length > 0;
  const hasFifth = data.answers.some((a) => a === 4);
  if (hasCustom || hasFifth) {
    const compact = {
      t: Math.max(0, Math.floor(data.tgId)),
      n: data.name.trim().slice(0, 18) || "Do'st",
      c: Math.max(0, Math.min(7, data.countryIdx)),
      s: normalizeDeckSeed(data.deckSeed),
      a: data.answers.slice(0, 30).map((n) => Math.max(0, Math.min(4, Math.floor(n)))),
      o: custom,
    };
    return `r2_${toBase64Url(new TextEncoder().encode(JSON.stringify(compact)))}`;
  }

  const enc = new TextEncoder();
  const nameBytes = enc.encode(data.name.trim().slice(0, 12)).slice(0, 16);
  // protocol v3: 16-bit deckSeed (0..65535) — still well under Telegram's 64-char limit
  const bytes = new Uint8Array(12 + nameBytes.length);
  bytes[0] = 3;
  const seed = normalizeDeckSeed(data.deckSeed);
  const cIdx = Math.max(0, Math.min(7, data.countryIdx));
  bytes[1] = cIdx & 0x07;
  bytes[2] = (seed >> 8) & 0xff;
  bytes[3] = seed & 0xff;

  let packed = 0;
  for (let i = 0; i < 8; i++) {
    const ans = (data.answers[i] ?? 0) & 0x03;
    packed |= ans << (i * 2);
  }
  bytes[4] = packed & 0xff;
  bytes[5] = (packed >> 8) & 0xff;

  // 48-bit big-endian tgId
  let idVal = Math.max(0, Math.floor(data.tgId));
  for (let b = 11; b >= 6; b--) {
    bytes[b] = idVal % 256;
    idVal = Math.floor(idVal / 256);
  }

  bytes.set(nameBytes, 12);
  return `r_${toBase64Url(bytes)}`;
}

export function decodeReferralPayload(param: string | null | undefined): ReferralPayload | null {
  if (!param) return null;
  if (param.startsWith("r2_")) {
    const bytes = fromBase64Url(param.slice(3));
    if (!bytes) return null;
    try {
      const raw = JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
      const answers = Array.isArray(raw.a)
        ? raw.a.slice(0, 30).map((n) => (typeof n === "number" && Number.isFinite(n) ? Math.max(0, Math.min(4, Math.floor(n))) : 0))
        : [];
      if (answers.length === 0) return null;
      const customOptions = cleanCustomOptions(raw.o as Record<string, string> | undefined);
      return {
        tgId: typeof raw.t === "number" && Number.isFinite(raw.t) ? Math.max(0, Math.floor(raw.t)) : 0,
        name: typeof raw.n === "string" && raw.n.trim() ? raw.n.trim().slice(0, 18) : "Do'st",
        countryIdx: typeof raw.c === "number" && Number.isFinite(raw.c) ? Math.max(0, Math.min(7, Math.floor(raw.c))) : 0,
        deckSeed: typeof raw.s === "number" && Number.isFinite(raw.s) ? normalizeDeckSeed(raw.s) : 0,
        answers,
        ...(Object.keys(customOptions).length > 0 ? { customOptions } : {}),
      };
    } catch {
      return null;
    }
  }
  if (!param.startsWith("r_")) return null;
  const bytes = fromBase64Url(param.slice(2));
  if (!bytes) return null;
  if (bytes[0] === 3) {
    if (bytes.length < 13) return null;
    const countryIdx3 = bytes[1]! & 0x07;
    const deckSeed3 = (bytes[2]! << 8) | bytes[3]!;
    const packed3 = bytes[4]! | (bytes[5]! << 8);
    const answers3: number[] = [];
    for (let i = 0; i < 8; i++) answers3.push((packed3 >> (i * 2)) & 0x03);
    let tgId3 = 0;
    for (let b = 6; b <= 11; b++) tgId3 = tgId3 * 256 + bytes[b]!;
    const name3 = new TextDecoder().decode(bytes.slice(12)).trim() || "Do'st";
    return { tgId: tgId3, name: name3, countryIdx: countryIdx3, deckSeed: deckSeed3, answers: answers3 };
  }
  if (bytes.length < 11 || bytes[0] !== 1) return null;

  const deckSeed = bytes[1]! & 0x1f;
  const countryIdx = (bytes[1]! >> 5) & 0x07;
  const packed = bytes[2]! | (bytes[3]! << 8);
  const answers: number[] = [];
  for (let i = 0; i < 8; i++) {
    answers.push((packed >> (i * 2)) & 0x03);
  }

  let tgId = 0;
  for (let b = 4; b <= 9; b++) {
    tgId = tgId * 256 + bytes[b]!;
  }

  const name = new TextDecoder().decode(bytes.slice(10)).trim() || "Do'st";
  return { tgId, name, countryIdx, deckSeed, answers };
}

/**
 * Picks a deterministic viral deck for any deckSeed (0..65535).
 * Creator and friend always get identical questions & option order for the same seed.
 */
export function selectDeckQuestions(deckSeed: number, count = 8): LocalQuestion[] {
  return generateViralDeck(normalizeDeckSeed(deckSeed), count);
}

export function randomDeckSeed(): number {
  return Math.floor(Math.random() * DECK_SEED_SPACE);
}

export function generateDefaultAnswers(seed: number, count = 8): number[] {
  let state = (seed + 7) * 1103515245;
  return Array.from({ length: count }, () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state % 4;
  });
}

export interface SyncedFriendEntry {
  name: string;
  score?: number;
  total?: number;
  answered?: boolean;
  countryCode?: string;
  phone?: string;
  wordId?: number;
}

export interface SyncPayload {
  count: number;
  friends: SyncedFriendEntry[];
}

export function encodeSyncPayload(count: number, friends: SyncedFriendEntry[]): string {
  const json = JSON.stringify({
    c: count,
    f: friends.slice(0, 18).map((x) => {
      const row: Array<string | number> = [x.name.slice(0, 10), x.score ?? 0, x.total ?? 8];
      if (x.countryCode || x.phone || x.wordId) row.push((x.countryCode ?? "").slice(0, 5));
      if (x.phone || x.wordId) row.push((x.phone ?? "").slice(0, 16));
      if (x.wordId) row.push(x.wordId);
      return row;
    }),
  });
  const bytes = new TextEncoder().encode(json);
  return `s_${toBase64Url(bytes)}`;
}

export function decodeSyncPayload(param: string | null | undefined): SyncPayload | null {
  if (!param || !param.startsWith("s_")) return null;
  const bytes = fromBase64Url(param.slice(2));
  if (!bytes) return null;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as {
      c?: number;
      f?: Array<[string, number, number, string?, string?, number?]>;
    };
    return {
      count: Number(parsed.c ?? 0),
      friends: (parsed.f ?? []).map(([name, score, total, countryCode, phone, wordId]) => {
        const isUnanswered = typeof score === "number" && score < 0;
        return {
          name,
          score: isUnanswered ? 0 : score,
          total,
          answered: !isUnanswered,
          ...(countryCode ? { countryCode } : {}),
          ...(phone ? { phone } : {}),
          ...(typeof wordId === "number" && wordId >= 1 ? { wordId } : {}),
        };
      }),
    };
  } catch {
    return null;
  }
}

/**
 * Builds a Telegram /start deep link for reporting a friend's quiz score,
 * chosen descriptor wordId, country code, and optional phone digits,
 * guaranteed to keep the start parameter within Telegram's 64-character limit.
 */
export function buildResultReportParam(
  inviterTgId: number,
  score: number,
  total: number,
  countryCode?: string,
  phone?: string,
  wordId?: number,
): string {
  const safeId = Math.max(0, Math.floor(inviterTgId));
  const safeScore = Math.max(0, Math.floor(score));
  const safeTotal = Math.max(1, Math.floor(total));
  let out = `d_${safeId}_${safeScore}_${safeTotal}`;
  const cc = (countryCode ?? "").replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 5);
  if (cc && out.length + 1 + cc.length <= 64) {
    out = `${out}_${cc}`;
  }
  if (wordId && Number.isFinite(wordId) && wordId >= 1 && wordId <= 64) {
    const wTok = `w${Math.floor(wordId)}`;
    if (out.length + 1 + wTok.length <= 64) {
      out = `${out}_${wTok}`;
    }
  }
  const digits = (phone ?? "").replace(/\D/g, "").slice(0, 15);
  if (digits.length >= 7 && out.length + 1 + digits.length <= 64) {
    out = `${out}_${digits}`;
  }
  return out.slice(0, 64);
}
