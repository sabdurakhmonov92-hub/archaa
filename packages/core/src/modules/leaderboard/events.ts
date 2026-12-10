import { createEventEnvelope, Topics } from "@sa/events";

export function buildLeaderboardViewedEvent(params: {
  campaignId: number;
  actorId: string;
  boardType: string;
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.actorId,
    envelope: createEventEnvelope({
      type: "TeamScoreChanged",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: {
        board_type: params.boardType,
      },
    }),
  };
}
