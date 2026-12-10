import { createHash } from "node:crypto";
import { RedisKeys } from "@sa/cache";
import {
  AppError,
  BulkGreetingRequestSchema,
  RenderGreetingRequestSchema,
  type Language,
  type RenderGreetingResponse,
  type WishRole,
} from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState, getEffectiveSystemFlags } from "../campaigns/index.js";
import {
  fetchTemplatesFromDb,
  fetchWishesFromDb,
  saveGreetingHistoryTx,
} from "./repo.js";
import type { RenderGreetingInput } from "./types.js";

export function computeGreetingCacheKey(input: RenderGreetingInput): string {
  return createHash("sha256")
    .update(
      JSON.stringify({
        t: input.templateSlug,
        n: input.recipientName.trim(),
        r: input.role,
        w: input.wishText.trim(),
        f: input.font,
        l: input.lang,
      }),
    )
    .digest("hex")
    .slice(0, 32);
}

async function requestCardRender(
  ctx: CoreContext,
  cacheKey: string,
  input: RenderGreetingInput,
): Promise<string> {
  const redisKey = RedisKeys.greetingCache(cacheKey);
  const cachedUrl = await ctx.redis.cache.get(redisKey);
  if (cachedUrl) {
    return cachedUrl;
  }

  let imageUrl = `${ctx.env.RENDERER_URL}/cards/${cacheKey}.png`;
  try {
    const res = await fetch(`${ctx.env.RENDERER_URL}/render`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ cacheKey, ...input }),
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = (await res.json()) as { imageUrl?: string };
      if (data.imageUrl) {
        imageUrl = data.imageUrl;
      }
    }
  } catch (err) {
    ctx.logger.warn({ err, cacheKey }, "Renderer unreachable, returning deterministic card URL");
  }

  await ctx.redis.cache.set(redisKey, imageUrl, "EX", 86400);
  return imageUrl;
}

export async function getGreetingTemplates(ctx: CoreContext, lang: Language = "uz") {
  return fetchTemplatesFromDb(ctx.db.global, lang);
}

export async function getGreetingWishes(
  ctx: CoreContext,
  role: WishRole | undefined,
  lang: Language = "uz",
) {
  return fetchWishesFromDb(ctx.db.global, role, lang);
}

export async function renderGreetingCard(
  ctx: CoreContext,
  senderId: string,
  input: unknown,
): Promise<RenderGreetingResponse> {
  const flags = await getEffectiveSystemFlags(ctx);
  if (!flags.greetings) {
    throw new AppError("DEGRADED_MODE", "Greeting studio temporarily paused", 503);
  }

  const parsed = RenderGreetingRequestSchema.parse(input);
  const campaign = await getCurrentCampaignState(ctx);
  const cacheKey = computeGreetingCacheKey(parsed);
  const imageUrl = await requestCardRender(ctx, cacheKey, parsed);

  const greetingId = await saveGreetingHistoryTx(ctx.db, {
    campaignId: campaign.campaignId,
    senderId,
    templateSlug: parsed.templateSlug,
    recipientName: parsed.recipientName,
    role: parsed.role,
    cacheKey,
    imageUrl,
  });

  return {
    greetingId,
    imageUrl,
    cacheKey,
  };
}

export async function renderBulkGreetingCards(
  ctx: CoreContext,
  senderId: string,
  input: unknown,
) {
  const flags = await getEffectiveSystemFlags(ctx);
  if (!flags.greetings) {
    throw new AppError("DEGRADED_MODE", "Greeting studio temporarily paused", 503);
  }

  const parsed = BulkGreetingRequestSchema.parse(input);
  const campaign = await getCurrentCampaignState(ctx);
  const batchId = ctx.db.router.nextIdCoLocated(senderId);

  const items = await Promise.all(
    parsed.recipientNames.map(async (recipientName) => {
      const singleInput: RenderGreetingInput = {
        templateSlug: parsed.templateSlug,
        recipientName,
        role: parsed.role,
        wishText: parsed.wishText,
        font: parsed.font,
        lang: parsed.lang,
      };
      const cacheKey = computeGreetingCacheKey(singleInput);
      const imageUrl = await requestCardRender(ctx, cacheKey, singleInput);
      await saveGreetingHistoryTx(ctx.db, {
        campaignId: campaign.campaignId,
        senderId,
        templateSlug: parsed.templateSlug,
        recipientName,
        role: parsed.role,
        cacheKey,
        imageUrl,
      });
      return { recipientName, imageUrl };
    }),
  );

  return { batchId, items };
}
