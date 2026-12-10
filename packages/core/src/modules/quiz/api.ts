import { LanguageSchema } from "@sa/contracts";
import type { CoreRouteRegister } from "../../context.js";
import {
  createOrReplaceQuiz,
  getOwnerActiveQuiz,
  getPublicQuiz,
  getQuizCatalog,
  swapQuizQuestions,
} from "./service.js";

export const registerQuizRoutes: CoreRouteRegister = (
  app,
  ctx,
  { requireAuth, optionalAuth },
) => {
  app.get("/v1/quiz/questions", async (req, reply) => {
    const auth = await optionalAuth(req);
    const qLang = (req.query as { lang?: string }).lang;
    const lang = LanguageSchema.catch(auth?.lang ?? "uz").parse(qLang ?? auth?.lang ?? "uz");
    const catalog = await getQuizCatalog(ctx, lang);
    return reply.send(catalog);
  });

  app.get("/v1/quiz/mine", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const quiz = await getOwnerActiveQuiz(ctx, auth.uid);
    return reply.send({ quiz });
  });

  app.post("/v1/quiz", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await createOrReplaceQuiz(ctx, auth.uid, req.body);
    return reply.code(201).send(res);
  });

  app.post("/v1/quiz/:id/swap", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const res = await swapQuizQuestions(ctx, auth.uid, id, req.body);
    return reply.send(res);
  });

  app.get("/v1/quiz/:id/public", async (req, reply) => {
    const auth = await optionalAuth(req);
    const { id } = req.params as { id: string };
    const qLang = (req.query as { lang?: string }).lang;
    const lang = LanguageSchema.catch(auth?.lang ?? "uz").parse(qLang ?? auth?.lang ?? "uz");
    const pub = await getPublicQuiz(ctx, id, auth?.uid ?? null, lang);
    return reply.send(pub);
  });
};
