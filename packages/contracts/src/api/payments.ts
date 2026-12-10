import { z } from "zod";
import { SnowflakeIdSchema } from "../common/id.js";

export const CreateInvoiceRequestSchema = z.object({
  sku: z.string().min(1).max(64),
});

export const CreateInvoiceResponseSchema = z.object({
  invoiceLink: z.string().url(),
  sku: z.string(),
  stars: z.number().int().positive(),
});

export const StarsWebhookRequestSchema = z.object({
  update_id: z.number().int(),
  charge_id: z.string().min(1),
  uid: SnowflakeIdSchema,
  sku: z.string().min(1),
  stars: z.number().int().positive(),
});

export type CreateInvoiceRequest = z.infer<typeof CreateInvoiceRequestSchema>;
export type CreateInvoiceResponse = z.infer<typeof CreateInvoiceResponseSchema>;
export type StarsWebhookRequest = z.infer<typeof StarsWebhookRequestSchema>;
