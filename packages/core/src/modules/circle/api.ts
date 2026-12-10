import { SelectTreeRequestSchema } from "@sa/contracts";
import type { CoreRouteRegister } from "../../context.js";
import { getCircleState, selectTreeSkin } from "./service.js";

export const registerCircleRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.get("/v1/archa/circle", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const circle = await getCircleState(ctx, auth.uid, auth.lang);
    const ifNoneMatch = req.headers["if-none-match"];
    if (ifNoneMatch && ifNoneMatch === circle.etag) {
      return reply.code(304).send();
    }
    return reply.header("ETag", circle.etag).send(circle);
  });

  app.post("/v1/archa/select-tree", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const body = SelectTreeRequestSchema.parse(req.body);
    const res = await selectTreeSkin(ctx, auth.uid, body.treeSlug);
    return reply.send(res);
  });
};
