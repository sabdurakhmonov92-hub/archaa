import { LanguageSchema, WishRoleSchema } from "@sa/contracts";
import type { CoreRouteRegister } from "../../context.js";
import {
  getGreetingTemplates,
  getGreetingWishes,
  renderBulkGreetingCards,
  renderGreetingCard,
} from "./service.js";

export const registerGreetingRoutes: CoreRouteRegister = (
  app,
  ctx,
  { requireAuth, optionalAuth },
) => {
  app.get("/v1/greetings/templates", async (req, reply) => {
    const auth = await optionalAuth(req);
    const qLang = (req.query as { lang?: string }).lang;
    const lang = LanguageSchema.catch(auth?.lang ?? "uz").parse(qLang ?? auth?.lang ?? "uz");
    const templates = await getGreetingTemplates(ctx, lang);
    return reply.send({ templates });
  });

  app.get("/v1/greetings/wishes", async (req, reply) => {
    const auth = await optionalAuth(req);
    const query = req.query as { role?: string; lang?: string };
    const lang = LanguageSchema.catch(auth?.lang ?? "uz").parse(query.lang ?? auth?.lang ?? "uz");
    const role = query.role ? WishRoleSchema.parse(query.role) : undefined;
    const wishes = await getGreetingWishes(ctx, role, lang);
    return reply.send({ wishes });
  });

  app.post("/v1/greetings/render", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await renderGreetingCard(ctx, auth.uid, req.body);
    return reply.send(res);
  });

  app.post("/v1/greetings/bulk", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await renderBulkGreetingCards(ctx, auth.uid, req.body);
    return reply.send(res);
  });
};
