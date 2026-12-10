import {
  AppError,
  CreateInvoiceRequestSchema,
  StarsWebhookRequestSchema,
  type CreateInvoiceResponse,
  type Language,
  type ShopCatalogResponse,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "../campaigns/index.js";
import { invalidateBootstrapCache, lookupUserPublicSummary } from "../identity/index.js";
import { getUserOwnedSkus, listTreeTypes, recordStarsPurchaseTx } from "./repo.js";

export const PREMIUM_BUNDLE_SKU = "premium_bundle";
export const PREMIUM_BUNDLE_STARS = 199;

export async function getShopCatalog(
  ctx: CoreContext,
  userId: string | null,
  lang: Language = "uz",
): Promise<ShopCatalogResponse> {
  const [trees, ownedSkus, user] = await Promise.all([
    listTreeTypes(ctx.db),
    userId ? getUserOwnedSkus(ctx.db, userId) : Promise.resolve([]),
    userId ? lookupUserPublicSummary(ctx, userId) : Promise.resolve(null),
  ]);

  const ownedSet = new Set(ownedSkus);
  const hasBundle = ownedSet.has(PREMIUM_BUNDLE_SKU);

  // Determine user's active tree from shard if signed in
  let activeTree = "classic";
  if (userId && user) {
    const pool = ctx.db.router.getPoolForId(userId);
    const res = await pool.query<{ active_tree: string }>(
      `SELECT active_tree FROM users WHERE user_id = $1`,
      [userId],
    );
    activeTree = res.rows[0]?.active_tree ?? "classic";
  }

  return {
    trees: trees.map((t) => ({
      slug: t.slug,
      name: lang === "ru" ? t.nameRu : t.nameUz,
      subtitle: lang === "ru" ? t.subtitleRu : t.subtitleUz,
      priceStars: t.priceStars,
      isFree: t.isFree,
      owned: t.isFree || hasBundle || ownedSet.has(t.slug),
      active: activeTree === t.slug,
      badge: t.isFree ? (lang === "ru" ? "Бесплатно" : "Bepul") : `${t.priceStars} ⭐`,
      accentColor: t.accentColor,
    })),
    premiumBundle: {
      sku: PREMIUM_BUNDLE_SKU,
      title:
        lang === "ru"
          ? "Все 8 ёлок + VIP-значок 2027"
          : "Barcha 8 ta archa + VIP-2027 to'plami",
      priceStars: PREMIUM_BUNDLE_STARS,
      owned: hasBundle,
    },
  };
}

export async function createStarsInvoice(
  ctx: CoreContext,
  userId: string,
  input: unknown,
): Promise<CreateInvoiceResponse> {
  const flags = await getEffectiveSystemFlags(ctx);
  if (!flags.shop) {
    throw new AppError("DEGRADED_MODE", "Shop is temporarily paused", 503);
  }

  const parsed = CreateInvoiceRequestSchema.parse(input);
  let title = "Sirli Archa VIP";
  let description = "Barcha bayram arachalari to'plami";
  let stars = PREMIUM_BUNDLE_STARS;

  if (parsed.sku !== PREMIUM_BUNDLE_SKU) {
    const trees = await listTreeTypes(ctx.db);
    const tree = trees.find((t) => t.slug === parsed.sku);
    if (!tree) {
      throw new AppError("NOT_FOUND", "Unknown shop SKU", 404);
    }
    if (tree.isFree || tree.priceStars <= 0) {
      throw new AppError("BAD_REQUEST", "This tree skin is free", 400);
    }
    title = tree.nameUz;
    description = tree.subtitleUz;
    stars = tree.priceStars;
  }

  let invoiceLink = `https://t.me/${ctx.env.BOT_USERNAME}?start=pay_${parsed.sku}`;
  if (
    ctx.env.BOT_TOKEN &&
    !ctx.env.BOT_TOKEN.includes("REPLACE") &&
    !ctx.env.BOT_TOKEN.includes("placeholder")
  ) {
    try {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${ctx.env.BOT_TOKEN}/createInvoiceLink`,
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            title,
            description,
            payload: JSON.stringify({ uid: userId, sku: parsed.sku }),
            currency: "XTR",
            prices: [{ label: title, amount: stars }],
          }),
          signal: AbortSignal.timeout(4000),
        },
      );
      if (tgRes.ok) {
        const json = (await tgRes.json()) as { ok: boolean; result?: string };
        if (json.ok && json.result) {
          invoiceLink = json.result;
        }
      }
    } catch (err) {
      ctx.logger.warn({ err, sku: parsed.sku }, "Failed to reach Telegram createInvoiceLink");
    }
  }

  return {
    invoiceLink,
    sku: parsed.sku,
    stars,
  };
}

export async function handleStarsPaymentWebhook(ctx: CoreContext, input: unknown) {
  const parsed = StarsWebhookRequestSchema.parse(input);
  const campaign = await getCurrentCampaignState(ctx);
  const result = await recordStarsPurchaseTx(ctx.db, {
    campaignId: campaign.campaignId,
    userId: parsed.uid,
    chargeId: parsed.charge_id,
    sku: parsed.sku,
    stars: parsed.stars,
  });

  await invalidateBootstrapCache(ctx, parsed.uid);
  return {
    ok: true,
    purchaseId: result.purchaseId,
    alreadyProcessed: result.alreadyProcessed,
  };
}
