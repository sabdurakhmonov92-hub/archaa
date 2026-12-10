import { z } from "zod";

export const TreeCatalogItemSchema = z.object({
  slug: z.string(),
  name: z.string(),
  subtitle: z.string(),
  priceStars: z.number().int().min(0),
  isFree: z.boolean(),
  owned: z.boolean(),
  active: z.boolean(),
  badge: z.string().nullable(),
  accentColor: z.string(),
});

export const ShopCatalogResponseSchema = z.object({
  trees: z.array(TreeCatalogItemSchema),
  premiumBundle: z.object({
    sku: z.string(),
    title: z.string(),
    priceStars: z.number().int().positive(),
    owned: z.boolean(),
  }),
});

export type TreeCatalogItem = z.infer<typeof TreeCatalogItemSchema>;
export type ShopCatalogResponse = z.infer<typeof ShopCatalogResponseSchema>;
