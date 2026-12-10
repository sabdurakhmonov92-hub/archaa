import type { CoreRouteRegister } from "../../context.js";
import { getEyesResult } from "./service.js";

export const registerEyesRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.get("/v1/eyes", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const result = await getEyesResult(ctx, auth.uid, auth.lang);
    return reply.send(result);
  });
};
