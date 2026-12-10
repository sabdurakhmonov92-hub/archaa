export interface SharedSealedLetter {
  to: string;
  body: string;
  hintType: "anonymous" | "emoji" | "initial" | "named";
  hintText: string;
  from: string;
  lang: "uz" | "ru";
}

export interface StoredSentLetter extends SharedSealedLetter {
  id: string;
  mode: "direct" | "link";
  shareUrl: string;
  createdAt: string;
}

const SENT_STORAGE_KEY = "sa_sent_letters_v1";

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]!);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const clean = input.trim().replace(/-/g, "+").replace(/_/g, "/");
    if (!clean || clean.length > 2048) return null;
    const padded = clean + "===".slice((clean.length + 3) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export function encodeSharedLetter(letter: SharedSealedLetter): string {
  const compact = {
    t: letter.to.trim().slice(0, 28),
    b: letter.body.trim().slice(0, 280),
    k:
      letter.hintType === "anonymous"
        ? "a"
        : letter.hintType === "emoji"
          ? "e"
          : letter.hintType === "initial"
            ? "i"
            : "n",
    h: letter.hintText.trim().slice(0, 16),
    f: letter.hintType === "named" ? letter.from.trim().slice(0, 28) : "",
    l: letter.lang === "ru" ? "r" : "u",
  };
  return toBase64Url(new TextEncoder().encode(JSON.stringify(compact)));
}

export function decodeSharedLetter(token: string | null | undefined): SharedSealedLetter | null {
  if (!token) return null;
  const bytes = fromBase64Url(token);
  if (!bytes) return null;
  try {
    const raw = JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
    const body = typeof raw.b === "string" ? raw.b.trim().slice(0, 280) : "";
    if (body.length < 3) return null;
    const to = typeof raw.t === "string" ? raw.t.trim().slice(0, 28) : "";
    const k = raw.k;
    const hintType: SharedSealedLetter["hintType"] =
      k === "e" ? "emoji" : k === "i" ? "initial" : k === "n" ? "named" : "anonymous";
    const hintText = typeof raw.h === "string" ? raw.h.trim().slice(0, 16) : "";
    const from = hintType === "named" && typeof raw.f === "string" ? raw.f.trim().slice(0, 28) : "";
    const lang: "uz" | "ru" = raw.l === "r" ? "ru" : "uz";
    return { to, body, hintType, hintText, from, lang };
  } catch {
    return null;
  }
}

export function buildSharedLetterUrl(letter: SharedSealedLetter): string {
  const token = encodeSharedLetter(letter);
  const origin =
    typeof window !== "undefined" && /^https?:\/\//i.test(window.location.origin)
      ? window.location.origin
      : "https://archaa-ai.web.app";
  return `${origin}/?m=${token}`;
}

export function readIncomingSharedLetterFromUrl(): SharedSealedLetter | null {
  if (typeof window === "undefined") return null;
  try {
    const token = new URLSearchParams(window.location.search).get("m");
    return decodeSharedLetter(token);
  } catch {
    return null;
  }
}

export function clearIncomingSharedLetterFromUrl(): void {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("m")) {
      url.searchParams.delete("m");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
  } catch {
    // Ignore history restrictions
  }
}

export function loadSentLetters(): StoredSentLetter[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredSentLetter[]).slice(0, 30) : [];
  } catch {
    return [];
  }
}

export function saveSentLetter(entry: StoredSentLetter): StoredSentLetter[] {
  const next = [entry, ...loadSentLetters()].slice(0, 30);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(SENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}
