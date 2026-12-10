import { createEventEnvelope, Topics } from "@sa/events";

export function buildTeamScoreChangedEvent(params: {
  campaignId: number;
  actorId: string;
  teamId: string;
  delta: number;
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.teamId,
    envelope: createEventEnvelope({
      type: "TeamScoreChanged",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: {
        team_id: params.teamId,
        delta: params.delta,
      },
    }),
  };
}
