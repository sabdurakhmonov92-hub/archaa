import type { CoreRouteRegister } from "../../context.js";
import { comparePair, getYearSummary } from "./service.js";

export const registerPairRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.post("/v1/pair/compare", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await comparePair(ctx, auth.uid, req.body, auth.lang);
    return reply.send(res);
  });

  app.get("/v1/year/summary", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await getYearSummary(ctx, auth.uid, auth.lang);
    return reply.send(res);
  });
};
