import type { FastifyInstance } from "fastify";
import type { CoreContext, CoreRouteRegister } from "./context.js";

import { registerCampaignRoutes } from "./modules/campaigns/index.js";
import { registerIdentityRoutes } from "./modules/identity/index.js";
import { registerReferralRoutes } from "./modules/referral/index.js";
import { registerCircleRoutes } from "./modules/circle/index.js";
import { registerQuizRoutes } from "./modules/quiz/index.js";
import { registerGuessRoutes } from "./modules/guess/index.js";
import { registerEyesRoutes } from "./modules/eyes/index.js";
import { registerModerationRoutes } from "./modules/moderation/index.js";
import { registerLettersRoutes } from "./modules/letters/index.js";
import { registerGreetingRoutes } from "./modules/greeting/index.js";
import { registerTeamsRoutes } from "./modules/teams/index.js";
import { registerLeaderboardRoutes } from "./modules/leaderboard/index.js";
import { registerPairRoutes } from "./modules/pair/index.js";
import { registerGroupsRoutes } from "./modules/groups/index.js";
import { registerSantaRoutes } from "./modules/santa/index.js";
import { registerPaymentsRoutes } from "./modules/payments/index.js";
import { registerNotificationRoutes } from "./modules/notifications/index.js";

export * from "./context.js";

export * as campaignsModule from "./modules/campaigns/index.js";
export * as identityModule from "./modules/identity/index.js";
export * as referralModule from "./modules/referral/index.js";
export * as circleModule from "./modules/circle/index.js";
export * as quizModule from "./modules/quiz/index.js";
export * as guessModule from "./modules/guess/index.js";
export * as eyesModule from "./modules/eyes/index.js";
export * as moderationModule from "./modules/moderation/index.js";
export * as lettersModule from "./modules/letters/index.js";
export * as greetingModule from "./modules/greeting/index.js";
export * as teamsModule from "./modules/teams/index.js";
export * as leaderboardModule from "./modules/leaderboard/index.js";
export * as pairModule from "./modules/pair/index.js";
export * as groupsModule from "./modules/groups/index.js";
export * as santaModule from "./modules/santa/index.js";
export * as paymentsModule from "./modules/payments/index.js";
export * as notificationsModule from "./modules/notifications/index.js";

export function registerAllCoreRoutes(
  app: FastifyInstance,
  ctx: CoreContext,
  helpers: Parameters<CoreRouteRegister>[2],
): void {
  const registrars: CoreRouteRegister[] = [
    registerCampaignRoutes,
    registerIdentityRoutes,
    registerReferralRoutes,
    registerCircleRoutes,
    registerQuizRoutes,
    registerGuessRoutes,
    registerEyesRoutes,
    registerModerationRoutes,
    registerLettersRoutes,
    registerGreetingRoutes,
    registerTeamsRoutes,
    registerLeaderboardRoutes,
    registerPairRoutes,
    registerGroupsRoutes,
    registerSantaRoutes,
    registerPaymentsRoutes,
    registerNotificationRoutes,
  ];
  for (const reg of registrars) {
    reg(app, ctx, helpers);
  }
}
