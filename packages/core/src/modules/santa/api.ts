import type { CoreRouteRegister } from "../../context.js";
import {
  createSantaGroup,
  drawSantaGroup,
  getSantaGroupDetails,
  getSantaQaMessages,
  joinSantaGroup,
  postSantaQaMessage,
} from "./service.js";

export const registerSantaRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.post("/v1/santa/groups", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const group = await createSantaGroup(ctx, auth.uid, req.body);
    return reply.code(201).send(group);
  });

  app.get("/v1/santa/groups/:id", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const group = await getSantaGroupDetails(ctx, auth.uid, id);
    return reply.send(group);
  });

  app.post("/v1/santa/groups/:id/join", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const group = await joinSantaGroup(ctx, auth.uid, id, req.body);
    return reply.send(group);
  });

  app.post("/v1/santa/groups/:id/draw", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const res = await drawSantaGroup(ctx, auth.uid, id);
    return reply.send(res);
  });

  app.post("/v1/santa/groups/:id/qa", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const res = await postSantaQaMessage(ctx, auth.uid, id, req.body);
    return reply.code(201).send(res);
  });

  app.get("/v1/santa/groups/:id/qa", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const items = await getSantaQaMessages(ctx, auth.uid, id);
    return reply.send({ items });
  });
};
