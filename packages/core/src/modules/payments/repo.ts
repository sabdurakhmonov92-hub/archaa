import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { buildPurchaseDoneEvent } from "./events.js";
import type { TreeTypeRow } from "./types.js";

export async function listTreeTypes(db: DbClients): Promise<TreeTypeRow[]> {
  const res = await db.global.query<{
    slug: string;
    name_uz: string;
    name_ru: string;
    subtitle_uz: string;
    subtitle_ru: string;
    price_stars: number;
    is_free: boolean;
    accent_color: string;
    sort_order: number;
  }>(
    `SELECT slug, name_uz, name_ru, subtitle_uz, subtitle_ru, price_stars, is_free, accent_color, sort_order
     FROM tree_types ORDER BY sort_order ASC`,
  );
  return res.rows.map((r) => ({
    slug: r.slug,
    nameUz: r.name_uz,
    nameRu: r.name_ru,
    subtitleUz: r.subtitle_uz,
    subtitleRu: r.subtitle_ru,
    priceStars: r.price_stars,
    isFree: r.is_free,
    accentColor: r.accent_color,
    sortOrder: r.sort_order,
  }));
}

export async function getUserOwnedSkus(db: DbClients, userId: string): Promise<string[]> {
  const pool = db.router.getPoolForId(userId);
  const res = await pool.query<{ sku: string }>(
    `SELECT sku FROM entitlements WHERE user_id = $1 AND (valid_until IS NULL OR valid_until > NOW())`,
    [userId],
  );
  return res.rows.map((r) => r.sku);
}

export async function recordStarsPurchaseTx(
  db: DbClients,
  params: {
    campaignId: number;
    userId: string;
    chargeId: string;
    sku: string;
    stars: number;
  },
): Promise<{ purchaseId: string; alreadyProcessed: boolean }> {
  const pool = db.router.getPoolForId(params.userId);
  const purchaseId = db.router.nextIdCoLocated(params.userId);

  return withTransaction(pool, async (client) => {
    const ins = await client.query<{ purchase_id: string }>(
      `INSERT INTO purchases (purchase_id, user_id, telegram_charge_id, sku, stars, status)
       VALUES ($1, $2, $3, $4, $5, 'completed')
       ON CONFLICT (telegram_charge_id) DO NOTHING
       RETURNING purchase_id::text`,
      [purchaseId, params.userId, params.chargeId, params.sku, params.stars],
    );

    if ((ins.rowCount ?? 0) === 0) {
      return { purchaseId, alreadyProcessed: true };
    }

    await client.query(
      `INSERT INTO entitlements (user_id, sku, source)
       VALUES ($1, $2, 'stars')
       ON CONFLICT (user_id, sku) DO NOTHING`,
      [params.userId, params.sku],
    );

    if (params.sku === "premium_bundle") {
      await client.query(`UPDATE users SET is_premium = TRUE, updated_at = NOW() WHERE user_id = $1`, [
        params.userId,
      ]);
    } else {
      await client.query(`UPDATE users SET active_tree = $2, updated_at = NOW() WHERE user_id = $1`, [
        params.userId,
        params.sku,
      ]);
      await client.query(`UPDATE circle_state SET arch_type = $2, updated_at = NOW() WHERE owner_id = $1`, [
        params.userId,
        params.sku,
      ]);
    }

    const ev = buildPurchaseDoneEvent({
      campaignId: params.campaignId,
      userId: params.userId,
      purchaseId,
      sku: params.sku,
      stars: params.stars,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);

    return { purchaseId, alreadyProcessed: false };
  });
}
