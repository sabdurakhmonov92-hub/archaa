import { createEventEnvelope, Topics } from "@sa/events";

export function buildModerationFlaggedEvent(params: {
  campaignId: number;
  reportId: string;
  actorId: string;
  targetType: string;
  targetId: string;
  reason: string;
}) {
  return {
    topic: Topics.MODERATION_EVENTS,
    partitionKey: params.targetId,
    envelope: createEventEnvelope({
      type: "ModerationFlagged",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: {
        report_id: params.reportId,
        target_type: params.targetType,
        target_id: params.targetId,
        reason: params.reason,
      },
    }),
  };
}

export function buildCapsuleModeratedEvent(params: {
  campaignId: number;
  capsuleId: string;
  actorId: string;
  status: string;
}) {
  return {
    topic: Topics.MODERATION_EVENTS,
    partitionKey: params.capsuleId,
    envelope: createEventEnvelope({
      type: "CapsuleModerated",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: {
        capsule_id: params.capsuleId,
        status: params.status,
      },
    }),
  };
}
