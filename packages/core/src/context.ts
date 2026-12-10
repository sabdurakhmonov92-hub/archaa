import type { FastifyReply, FastifyRequest } from "fastify";
import type { BaseEnv } from "@sa/config";
import type { DualRedisClients } from "@sa/cache";
import type { DbClients } from "@sa/db";
import type { Logger } from "@sa/observability";
import type { IdentityVaultClient, SessionClaims } from "@sa/security";

export interface CoreContext {
  db: DbClients;
  redis: DualRedisClients;
  env: BaseEnv;
  logger: Logger;
  vault: IdentityVaultClient;
}

export interface AuthenticatedRequest extends FastifyRequest {
  auth?: SessionClaims;
}

export type CoreRouteRegister = (
  app: import("fastify").FastifyInstance,
  ctx: CoreContext,
  helpers: {
    requireAuth: (req: AuthenticatedRequest, reply: FastifyReply) => Promise<SessionClaims>;
    optionalAuth: (req: AuthenticatedRequest) => Promise<SessionClaims | null>;
  },
) => void;
