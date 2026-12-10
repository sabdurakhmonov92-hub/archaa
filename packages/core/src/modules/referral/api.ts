import type { CoreRouteRegister } from "../../context.js";
import { getReferralStats } from "./service.js";

export const registerReferralRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.get("/v1/referrals/stats", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const stats = await getReferralStats(ctx, auth.uid);
    return reply.send(stats);
  });
};
