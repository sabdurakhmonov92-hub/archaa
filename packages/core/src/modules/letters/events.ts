import { createEventEnvelope, Topics } from "@sa/events";

export function buildCapsuleCreatedEvent(params: {
  campaignId: number;
  actorId: string;
  recipientId: string;
  capsuleId: string;
  hintType: string;
  deliverAt: string;
  moderation: "pending" | "approved" | "blocked";
}) {
  return {
    topic: Topics.LETTER_EVENTS,
    partitionKey: params.recipientId,
    envelope: createEventEnvelope({
      type: "CapsuleCreated",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: {
        recipient_id: params.recipientId,
        capsule_id: params.capsuleId,
        hint_type: params.hintType,
        deliver_at: params.deliverAt,
        moderation: params.moderation,
      },
    }),
  };
}

export function buildCapsuleOpenedEvent(params: {
  campaignId: number;
  recipientId: string;
  capsuleId: string;
}) {
  return {
    topic: Topics.LETTER_EVENTS,
    partitionKey: params.recipientId,
    envelope: createEventEnvelope({
      type: "CapsuleOpened",
      campaignId: params.campaignId,
      actorId: params.recipientId,
      payload: {
        recipient_id: params.recipientId,
        capsule_id: params.capsuleId,
      },
    }),
  };
}
