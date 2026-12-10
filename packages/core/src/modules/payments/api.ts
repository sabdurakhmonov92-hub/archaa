import { verifyWebhookSecretToken } from "@sa/security";
import { AppError } from "@sa/contracts";
import type { CoreRouteRegister } from "../../context.js";
import {
  createStarsInvoice,
  getShopCatalog,
  handleStarsPaymentWebhook,
} from "./service.js";

export const registerPaymentsRoutes: CoreRouteRegister = (
  app,
  ctx,
  { requireAuth, optionalAuth },
) => {
  app.get("/v1/shop/trees", async (req, reply) => {
    const auth = await optionalAuth(req);
    const catalog = await getShopCatalog(ctx, auth?.uid ?? null, auth?.lang ?? "uz");
    return reply.send(catalog);
  });

  app.post("/v1/payments/stars/invoice", async (req, reply) => {
    const auth = await requireAuth(req, reply);
    const res = await createStarsInvoice(ctx, auth.uid, req.body);
    return reply.send(res);
  });

  app.post("/v1/payments/stars/webhook", async (req, reply) => {
    const secret = req.headers["x-telegram-bot-api-secret-token"] as string | undefined;
    if (!verifyWebhookSecretToken(secret, ctx.env.WEBHOOK_SECRET)) {
      throw new AppError("UNAUTHORIZED", "Invalid webhook secret", 401);
    }
    const res = await handleStarsPaymentWebhook(ctx, req.body);
    return reply.send(res);
  });
};
