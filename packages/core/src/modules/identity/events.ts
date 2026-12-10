import { createEventEnvelope, Topics } from "@sa/events";

export function buildUserSeenEvent(params: {
  campaignId: number;
  userId: string;
  tgId: number;
  isNewUser: boolean;
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.userId,
    envelope: createEventEnvelope({
      type: "UserSeen",
      campaignId: params.campaignId,
      actorId: params.userId,
      payload: {
        user_id: params.userId,
        tg_id: params.tgId,
        is_new_user: params.isNewUser,
      },
    }),
  };
}
