import type { CoreRouteRegister } from "../../context.js";
import { submitQuizGuess, voteQuizWord } from "./service.js";

export const registerGuessRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.post("/v1/quiz/:id/guess", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const result = await submitQuizGuess(ctx, id, auth.uid, req.body);
    return reply.code(201).send(result);
  });

  app.post("/v1/quiz/:id/word", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const result = await voteQuizWord(ctx, id, auth.uid, req.body);
    return reply.send(result);
  });
};
