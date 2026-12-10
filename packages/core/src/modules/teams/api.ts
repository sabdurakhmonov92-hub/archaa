import { TeamKindSchema } from "@sa/contracts";
import type { CoreRouteRegister } from "../../context.js";
import { joinTeam, listTeamsForUser } from "./service.js";

export const registerTeamsRoutes: CoreRouteRegister = (
  app,
  ctx,
  { requireAuth, optionalAuth },
) => {
  app.get("/v1/teams", async (req, reply) => {
    const auth = await optionalAuth(req);
    const qKind = (req.query as { kind?: string }).kind;
    const kind = qKind ? TeamKindSchema.parse(qKind) : undefined;
    const teams = await listTeamsForUser(ctx, auth?.uid ?? null, kind);
    return reply.send({ teams });
  });

  app.post("/v1/teams/:id/join", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const { id } = req.params as { id: string };
    const res = await joinTeam(ctx, auth.uid, id);
    return reply.send(res);
  });
};
