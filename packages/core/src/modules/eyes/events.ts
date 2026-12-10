import { createEventEnvelope, Topics } from "@sa/events";

export function buildEyesUnlockedEvent(params: {
  campaignId: number;
  ownerId: string;
  friendsCount: number;
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.ownerId,
    envelope: createEventEnvelope({
      type: "EyesUnlocked",
      campaignId: params.campaignId,
      actorId: params.ownerId,
      payload: {
        owner_id: params.ownerId,
        friends_count: params.friendsCount,
      },
    }),
  };
}
