import { createEventEnvelope, Topics } from "@sa/events";
import type { NotificationDispatchInput } from "./types.js";

export function buildNotificationRequestedEvent(
  params: NotificationDispatchInput & { campaignId: number },
) {
  return {
    topic: Topics.NOTIFICATION_EVENTS,
    partitionKey: params.userId,
    envelope: createEventEnvelope({
      type: "NotificationRequested",
      campaignId: params.campaignId,
      actorId: params.userId,
      payload: {
        user_id: params.userId,
        tg_id: params.tgId,
        priority: params.priority,
        template: params.template,
        lang: params.lang,
        vars: params.vars,
      },
    }),
  };
}

export function buildNotificationSentEvent(params: {
  campaignId: number;
  userId: string;
  template: string;
  priority: string;
}) {
  return {
    topic: Topics.NOTIFICATION_EVENTS,
    partitionKey: params.userId,
    envelope: createEventEnvelope({
      type: "NotificationSent",
      campaignId: params.campaignId,
      actorId: params.userId,
      payload: {
        user_id: params.userId,
        template: params.template,
        priority: params.priority,
      },
    }),
  };
}
