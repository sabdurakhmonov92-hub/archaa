import { createHmac, timingSafeEqual } from "node:crypto";
import { AppError } from "@sa/contracts";

export interface TelegramInitUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
}

export interface VerifiedInitData {
  user: TelegramInitUser;
  authDate: number;
  startParam?: string;
  queryId?: string;
}

const DEFAULT_MAX_AGE_SECONDS = 300; // 5 minutes per API specification

export function verifyWebhookSecretToken(provided: string | undefined, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyTelegramInitData(
  rawInitData: string,
  botToken: string,
  maxAgeSeconds = DEFAULT_MAX_AGE_SECONDS,
  nowSeconds = Math.floor(Date.now() / 1000),
): VerifiedInitData {
  if (!rawInitData || rawInitData.trim().length === 0) {
    throw new AppError("UNAUTHORIZED", "Missing Telegram initData", 401);
  }

  const params = new URLSearchParams(rawInitData);
  const hashHex = params.get("hash");
  if (!hashHex || !/^[0-9a-f]{64}$/i.test(hashHex)) {
    throw new AppError("UNAUTHORIZED", "Invalid initData signature format", 401);
  }

  const authDateRaw = params.get("auth_date");
  const authDate = authDateRaw ? Number(authDateRaw) : NaN;
  if (!Number.isFinite(authDate) || nowSeconds - authDate > maxAgeSeconds || authDate - nowSeconds > 60) {
    throw new AppError("UNAUTHORIZED", "Expired Telegram initData", 401);
  }

  const dataCheckPairs: string[] = [];
  for (const [key, value] of params.entries()) {
    if (key !== "hash") {
      dataCheckPairs.push(`${key}=${value}`);
    }
  }
  dataCheckPairs.sort((a, b) => a.localeCompare(b));
  const dataCheckString = dataCheckPairs.join("\n");

  const secretKey = createHmac("sha256", "WebAppData").update(botToken).digest();
  const computedHash = createHmac("sha256", secretKey).update(dataCheckString).digest();
  const providedHash = Buffer.from(hashHex, "hex");

  if (
    computedHash.length !== providedHash.length ||
    !timingSafeEqual(computedHash, providedHash)
  ) {
    throw new AppError("UNAUTHORIZED", "Invalid Telegram initData signature", 401);
  }

  const userJson = params.get("user");
  if (!userJson) {
    throw new AppError("UNAUTHORIZED", "Missing user payload in initData", 401);
  }

  let user: TelegramInitUser;
  try {
    user = JSON.parse(userJson) as TelegramInitUser;
  } catch {
    throw new AppError("UNAUTHORIZED", "Malformed user JSON in initData", 401);
  }

  if (!user || typeof user.id !== "number") {
    throw new AppError("UNAUTHORIZED", "Invalid user id in initData", 401);
  }

  return {
    user,
    authDate,
    startParam: params.get("start_param") ?? undefined,
    queryId: params.get("query_id") ?? undefined,
  };
}
