import { createEventEnvelope, Topics } from "@sa/events";

export function buildPurchaseDoneEvent(params: {
  campaignId: number;
  userId: string;
  purchaseId: string;
  sku: string;
  stars: number;
}) {
  return {
    topic: Topics.PAYMENT_EVENTS,
    partitionKey: params.userId,
    envelope: createEventEnvelope({
      type: "PurchaseDone",
      campaignId: params.campaignId,
      actorId: params.userId,
      payload: {
        user_id: params.userId,
        purchase_id: params.purchaseId,
        sku: params.sku,
        stars: params.stars,
      },
    }),
  };
}
