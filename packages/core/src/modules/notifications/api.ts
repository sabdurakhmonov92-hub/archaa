import { RedisKeys } from "@sa/cache";
import type { CoreRouteRegister } from "../../context.js";

export const registerNotificationRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.get("/v1/notifications/budget", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const dateKey = new Date().toISOString().slice(0, 10);
    const used = Number((await ctx.redis.state.get(RedisKeys.notifBudget(auth.uid, dateKey))) ?? 0);
    return reply.send({ used, maxPerDay: 3, remaining: Math.max(0, 3 - used) });
  });
};
