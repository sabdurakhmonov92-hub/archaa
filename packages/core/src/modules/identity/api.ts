import {
  AuthTelegramRequestSchema,
  UpdateProfileRequestSchema,
} from "@sa/contracts";
import type { CoreRouteRegister } from "../../context.js";
import {
  authenticateWithTelegram,
  deleteAccount,
  exportAccount,
  getUserBootstrap,
  resolveDeepLinkToken,
  updateProfile,
} from "./service.js";

export const registerIdentityRoutes: CoreRouteRegister = (app, ctx, { requireAuth }) => {
  app.post("/v1/auth/telegram", async (req, reply) => {
    const body = AuthTelegramRequestSchema.parse(req.body);
    const result = await authenticateWithTelegram(ctx, body.initData);
    return reply.send(result);
  });

  app.get("/v1/bootstrap", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const boot = await getUserBootstrap(ctx, auth.uid);
    const ifNoneMatch = req.headers["if-none-match"];
    if (ifNoneMatch && ifNoneMatch === boot.etag) {
      return reply.code(304).send();
    }
    return reply.header("ETag", boot.etag).send(boot);
  });

  app.patch("/v1/me", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const body = UpdateProfileRequestSchema.parse(req.body);
    const updated = await updateProfile(ctx, auth.uid, body);
    return reply.send(updated);
  });

  app.get("/v1/me/export", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const data = await exportAccount(ctx, auth.uid);
    return reply.send(data);
  });

  app.delete("/v1/me", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await deleteAccount(ctx, auth.uid);
    return reply.send(res);
  });

  app.get("/v1/links/:token", async (req, reply) => {
    const { token } = req.params as { token: string };
    const resolved = await resolveDeepLinkToken(ctx, token);
    return reply.send(resolved);
  });
};
