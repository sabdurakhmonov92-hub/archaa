import { createEventEnvelope, Topics } from "@sa/events";

export function buildReferralCountedEvent(params: {
  campaignId: number;
  inviterId: string;
  parentInviterId: string | null;
  inviteeId: string;
  depth: number;
  counted: boolean;
}) {
  return {
    topic: Topics.CIRCLE_EVENTS,
    partitionKey: params.inviterId,
    envelope: createEventEnvelope({
      type: "ReferralCounted",
      campaignId: params.campaignId,
      actorId: params.inviteeId,
      payload: {
        inviter_id: params.inviterId,
        parent_inviter_id: params.parentInviterId,
        invitee_id: params.inviteeId,
        depth: params.depth,
        counted: params.counted,
      },
    }),
  };
}
