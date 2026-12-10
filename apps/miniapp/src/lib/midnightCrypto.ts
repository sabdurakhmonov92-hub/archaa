export interface PreloadedEncryptedCapsule {
  capsuleId: string;
  ciphertext: string;
  wrappedKey: string;
  hintType: "anonymous" | "emoji" | "initial" | "named";
  hintText: string | null;
  senderDisplay: string | null;
  deliverAt: string;
  guessAttemptsLeft: number;
  guessedCorrectly: boolean;
}

export interface MidnightKeyManifest {
  campaignId: number;
  crkHex: string;
  releasedAt: string;
  revokedCapsuleIds: string[];
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function base64ToBytes(b64: string): Uint8Array {
  if (typeof atob === "function") {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      arr[i] = bin.charCodeAt(i);
    }
    return arr;
  }
  return new Uint8Array(Buffer.from(b64, "base64"));
}

/**
 * Node format: base64(iv[12] + authTag[16] + ciphertext[N])
 * WebCrypto AES-GCM expects: iv[12] and (ciphertext || authTag)
 */
function splitEnvelopeBytes(encodedB64: string): { iv: Uint8Array; payload: Uint8Array } {
  const raw = base64ToBytes(encodedB64);
  const iv = raw.slice(0, 12);
  const tag = raw.slice(12, 28);
  const enc = raw.slice(28);
  const payload = new Uint8Array(enc.length + tag.length);
  payload.set(enc, 0);
  payload.set(tag, enc.length);
  return { iv, payload };
}

export async function decryptCapsuleWithManifest(
  capsule: Pick<PreloadedEncryptedCapsule, "capsuleId" | "ciphertext" | "wrappedKey">,
  manifest: MidnightKeyManifest,
): Promise<string | null> {
  if (manifest.revokedCapsuleIds.includes(capsule.capsuleId)) {
    return null;
  }
  if (!manifest.crkHex || manifest.crkHex.length !== 64) {
    throw new Error("Invalid CRK hex in midnight manifest");
  }

  const subtle = globalThis.crypto.subtle;
  const kek = await subtle.importKey(
    "raw",
    hexToBytes(manifest.crkHex) as unknown as BufferSource,
    { name: "AES-GCM" },
    false,
    ["decrypt"],
  );

  const wrapped = splitEnvelopeBytes(capsule.wrappedKey);
  const dekRaw = await subtle.decrypt(
    { name: "AES-GCM", iv: wrapped.iv as unknown as BufferSource },
    kek,
    wrapped.payload as unknown as BufferSource,
  );

  const dek = await subtle.importKey("raw", dekRaw, { name: "AES-GCM" }, false, ["decrypt"]);
  const body = splitEnvelopeBytes(capsule.ciphertext);
  const plainBuf = await subtle.decrypt(
    { name: "AES-GCM", iv: body.iv as unknown as BufferSource },
    dek,
    body.payload as unknown as BufferSource,
  );

  return new TextDecoder().decode(plainBuf);
}

const PRELOAD_STORAGE_KEY = "sa_preloaded_capsules_2027";

export function savePreloadedBundleLocally(items: PreloadedEncryptedCapsule[]): void {
  try {
    localStorage.setItem(PRELOAD_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota issues
  }
}

export function loadPreloadedBundleLocally(): PreloadedEncryptedCapsule[] {
  try {
    const raw = localStorage.getItem(PRELOAD_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as PreloadedEncryptedCapsule[];
  } catch {
    return [];
  }
}
