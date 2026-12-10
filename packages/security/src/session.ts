import { createHmac, timingSafeEqual } from "node:crypto";
import { AppError } from "@sa/contracts";

export interface SessionClaims {
  uid: string;
  tgId: number;
  lang: "uz" | "ru";
  iat: number;
  exp: number;
}

const SESSION_TTL_SECONDS = 15 * 60; // 15 min per specification

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf.toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function base64UrlDecode(input: string): Buffer {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (input.length % 4)) % 4);
  return Buffer.from(padded, "base64");
}

export function signSessionToken(
  payload: Omit<SessionClaims, "iat" | "exp">,
  secret: string,
  ttlSeconds = SESSION_TTL_SECONDS,
): string {
  const now = Math.floor(Date.now() / 1000);
  const claims: SessionClaims = {
    ...payload,
    iat: now,
    exp: now + ttlSeconds,
  };
  const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = base64UrlEncode(JSON.stringify(claims));
  const signingInput = `${header}.${body}`;
  const sig = base64UrlEncode(createHmac("sha256", secret).update(signingInput).digest());
  return `${signingInput}.${sig}`;
}

export function verifySessionToken(
  token: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): SessionClaims {
  const parts = token.split(".");
  if (parts.length !== 3) {
    throw new AppError("UNAUTHORIZED", "Malformed session token", 401);
  }
  const [header, body, sig] = parts;
  if (!header || !body || !sig) {
    throw new AppError("UNAUTHORIZED", "Malformed session token", 401);
  }

  const signingInput = `${header}.${body}`;
  const expectedSig = base64UrlEncode(createHmac("sha256", secret).update(signingInput).digest());
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");

  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    throw new AppError("UNAUTHORIZED", "Invalid session token signature", 401);
  }

  let claims: SessionClaims;
  try {
    claims = JSON.parse(base64UrlDecode(body).toString("utf8")) as SessionClaims;
  } catch {
    throw new AppError("UNAUTHORIZED", "Malformed session claims", 401);
  }

  if (!claims.uid || typeof claims.exp !== "number" || claims.exp <= nowSeconds) {
    throw new AppError("UNAUTHORIZED", "Session token expired", 401);
  }

  return claims;
}
