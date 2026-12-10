import type { CoreRouteRegister } from "../../context.js";
import { getLeaderboard } from "./service.js";

export const registerLeaderboardRoutes: CoreRouteRegister = (
  app,
  ctx,
  { optionalAuth },
) => {
  app.get("/v1/leaderboards", async (req, reply) => {
    const auth = await optionalAuth(req);
    const query = req.query as { type?: string; scopeId?: string };
    const res = await getLeaderboard(
      ctx,
      query.type ?? "region",
      auth?.uid ?? null,
      auth?.lang ?? "uz",
      query.scopeId ?? "global",
    );
    return reply.send(res);
  });
};
