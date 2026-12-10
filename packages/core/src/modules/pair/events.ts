import { createEventEnvelope, Topics } from "@sa/events";

export function buildPairComparedEvent(params: {
  campaignId: number;
  userA: string;
  userB: string;
  compatibilityPercent: number;
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.userA,
    envelope: createEventEnvelope({
      type: "PairCompared",
      campaignId: params.campaignId,
      actorId: params.userA,
      payload: {
        user_a: params.userA,
        user_b: params.userB,
        compatibility_percent: params.compatibilityPercent,
      },
    }),
  };
}
