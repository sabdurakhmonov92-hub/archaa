import pino from "pino";

const PII_REDACT_PATHS = [
  "req.headers.authorization",
  "req.headers['x-telegram-init-data']",
  "req.headers['x-telegram-bot-api-secret-token']",
  "initData",
  "token",
  "botToken",
  "password",
  "ciphertext",
  "wrappedKey",
  "phone",
  "telegram_charge_id",
  "*.initData",
  "*.token",
  "*.password",
  "*.ciphertext",
  "*.phone",
];

export function createLogger(service: string, level = process.env.LOG_LEVEL ?? "info") {
  return pino({
    name: service,
    level,
    redact: {
      paths: PII_REDACT_PATHS,
      censor: "[REDACTED]",
    },
    timestamp: pino.stdTimeFunctions.isoTime,
    formatters: {
      level(label) {
        return { level: label };
      },
    },
  });
}

export type Logger = ReturnType<typeof createLogger>;
