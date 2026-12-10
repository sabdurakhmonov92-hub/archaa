import type { CoreRouteRegister } from "../../context.js";
import { blockUser, reportContent } from "./service.js";

export const registerModerationRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.post("/v1/reports", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await reportContent(ctx, auth.uid, req.body);
    return reply.code(201).send(res);
  });

  app.post("/v1/blocks", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await blockUser(ctx, auth.uid, req.body);
    return reply.send(res);
  });
};
