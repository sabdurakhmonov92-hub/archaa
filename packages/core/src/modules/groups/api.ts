import type { CoreRouteRegister } from "../../context.js";
import { getGroupTree, updateGroupSettings } from "./service.js";

export const registerGroupsRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.get("/v1/groups/:id", async (req, reply) => {
    const { id } = req.params as { id: string };
    const res = await getGroupTree(ctx, id);
    return reply.send(res);
  });

  app.post("/v1/groups/:id/settings", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const res = await updateGroupSettings(ctx, auth.uid, id, req.body);
    return reply.send(res);
  });
};
