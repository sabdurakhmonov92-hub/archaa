import { createEventEnvelope, Topics } from "@sa/events";

export function buildGreetingRenderedEvent(params: {
  campaignId: number;
  senderId: string;
  greetingId: string;
  templateSlug: string;
  cacheKey: string;
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.senderId,
    envelope: createEventEnvelope({
      type: "GreetingRendered",
      campaignId: params.campaignId,
      actorId: params.senderId,
      payload: {
        greeting_id: params.greetingId,
        sender_id: params.senderId,
        template_slug: params.templateSlug,
        cache_key: params.cacheKey,
      },
    }),
  };
}
