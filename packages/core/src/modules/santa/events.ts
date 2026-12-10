import { createEventEnvelope, Topics } from "@sa/events";

export function buildSantaDrawnEvent(params: {
  campaignId: number;
  actorId: string;
  groupId: string;
  participantCount: number;
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.groupId,
    envelope: createEventEnvelope({
      type: "SantaDrawn",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: {
        group_id: params.groupId,
        participant_count: params.participantCount,
      },
    }),
  };
}
