/**
 * Centralized Redis key registry (Appendix B).
 * All Redis keys MUST be constructed through this module.
 */
export const RedisKeys = {
  bootstrap: (uid: string) => `boot:${uid}`,
  quizPublic: (qid: string) => `quiz:pub:${qid}`,
  linkToken: (token: string) => `link:${token}`,
  circleState: (uid: string) => `circle:${uid}`,
  leaderboard: (type: string, scopeId: string) => `lb:${type}:${scopeId}`,
  rateLimit: (uidOrIp: string, action: string) => `limit:${uidOrIp}:${action}`,
  notifBudget: (uid: string, dateKey: string) => `notif:budget:${uid}:${dateKey}`,
  eventIdempotency: (eventId: string) => `idem:${eventId}`,
  httpIdempotency: (uid: string, key: string) => `http:idem:${uid}:${key}`,
  schedulerLock: (job: string) => `lock:${job}`,
  tgUpdateDedupe: (updateId: number) => `tg:dedupe:${updateId}`,
  greetingCache: (hash: string) => `greet:img:${hash}`,
  flagsGlobal: () => `cfg:flags:global`,
  campaignPhase: (campaignId: number) => `cfg:campaign:${campaignId}`,
  midnightManifest: (campaignId: number) => `cdn:manifest:${campaignId}`,
} as const;
