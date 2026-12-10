import { createEventEnvelope, Topics } from "@sa/events";

export function buildConfigChangedEvent(params: {
  campaignId: number;
  actorId: string;
  changes: Record<string, unknown>;
}) {
  return {
    topic: Topics.MODERATION_EVENTS,
    partitionKey: String(params.campaignId),
    envelope: createEventEnvelope({
      type: "ConfigChanged",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: params.changes,
    }),
  };
}
