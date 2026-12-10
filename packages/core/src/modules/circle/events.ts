import { createEventEnvelope, Topics } from "@sa/events";

export function buildCircleChangedEvent(params: {
  ownerId: string;
  campaignId: number;
  stage: number;
  friendsCount: number;
  directFriendsCount: number;
  networkFriendsCount: number;
}) {
  return {
    topic: Topics.CIRCLE_EVENTS,
    partitionKey: params.ownerId,
    envelope: createEventEnvelope({
      type: "CircleChanged",
      campaignId: params.campaignId,
      actorId: params.ownerId,
      payload: {
        owner_id: params.ownerId,
        stage: params.stage,
        friends_count: params.friendsCount,
        direct_friends_count: params.directFriendsCount,
        network_friends_count: params.networkFriendsCount,
      },
    }),
  };
}
