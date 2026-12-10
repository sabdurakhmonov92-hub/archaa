import type { CoreRouteRegister } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "./service.js";

export const registerCampaignRoutes: CoreRouteRegister = (app, ctx) => {
  app.get("/v1/campaign", async (_req, reply) => {
    const [campaign, flags] = await Promise.all([
      getCurrentCampaignState(ctx),
      getEffectiveSystemFlags(ctx),
    ]);
    return reply.send({ campaign, flags, serverTime: new Date().toISOString() });
  });
};
