import type { CoreRouteRegister } from "../../context.js";
import {
  createLetter,
  getLettersInbox,
  getPreloadLettersBundle,
  guessWhoSentLetter,
  replyToLetter,
} from "./service.js";

export const registerLettersRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.post("/v1/letters", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await createLetter(ctx, auth.uid, req.body);
    return reply.code(201).send(res);
  });

  app.get("/v1/letters/inbox", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await getLettersInbox(ctx, auth.uid);
    return reply.send(res);
  });

  app.get("/v1/letters/preload", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await getPreloadLettersBundle(ctx, auth.uid);
    return reply.send(res);
  });

  app.post("/v1/letters/:id/guess-who", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const res = await guessWhoSentLetter(ctx, auth.uid, id, req.body);
    return reply.send(res);
  });

  app.post("/v1/letters/:id/reply", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const res = await replyToLetter(ctx, auth.uid, id, req.body);
    return reply.send(res);
  });
};
