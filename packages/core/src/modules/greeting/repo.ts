import type { Pool } from "pg";
import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import type { GreetingTemplate, Language, WishItem, WishRole } from "@sa/contracts";
import { buildGreetingRenderedEvent } from "./events.js";

export async function fetchTemplatesFromDb(
  globalPool: Pool,
  lang: Language,
): Promise<GreetingTemplate[]> {
  const res = await globalPool.query<{
    slug: string;
    title_uz: string;
    title_ru: string;
    style_label: string;
    accent_color: string;
    bg_gradient: string;
    is_premium: boolean;
  }>(`SELECT slug, title_uz, title_ru, style_label, accent_color, bg_gradient, is_premium FROM greeting_templates`);

  return res.rows.map((r) => ({
    id: r.slug,
    slug: r.slug,
    title: lang === "ru" ? r.title_ru : r.title_uz,
    styleLabel: r.style_label,
    accentColor: r.accent_color,
    bgGradient: r.bg_gradient,
    isPremium: r.is_premium,
  }));
}

export async function fetchWishesFromDb(
  globalPool: Pool,
  role: WishRole | undefined,
  lang: Language,
): Promise<WishItem[]> {
  const res = role
    ? await globalPool.query<{ wish_id: number; role: WishRole; lang: Language; text: string }>(
        `SELECT wish_id, role, lang, text FROM wishes WHERE role = $1 AND lang = $2 ORDER BY wish_id ASC`,
        [role, lang],
      )
    : await globalPool.query<{ wish_id: number; role: WishRole; lang: Language; text: string }>(
        `SELECT wish_id, role, lang, text FROM wishes WHERE lang = $1 ORDER BY wish_id ASC`,
        [lang],
      );

  return res.rows.map((r) => ({
    id: r.wish_id,
    role: r.role,
    lang: r.lang,
    text: r.text,
  }));
}

export async function saveGreetingHistoryTx(
  db: DbClients,
  params: {
    campaignId: number;
    senderId: string;
    templateSlug: string;
    recipientName: string;
    role: WishRole;
    cacheKey: string;
    imageUrl: string;
  },
): Promise<string> {
  const pool = db.router.getPoolForId(params.senderId);
  const greetingId = db.router.nextIdCoLocated(params.senderId);

  await withTransaction(pool, async (client) => {
    await client.query(
      `INSERT INTO greeting_history (greeting_id, sender_id, template_slug, recipient_name, role, cache_key, image_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        greetingId,
        params.senderId,
        params.templateSlug,
        params.recipientName,
        params.role,
        params.cacheKey,
        params.imageUrl,
      ],
    );

    const ev = buildGreetingRenderedEvent({
      campaignId: params.campaignId,
      senderId: params.senderId,
      greetingId,
      templateSlug: params.templateSlug,
      cacheKey: params.cacheKey,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
  });

  return greetingId;
}
