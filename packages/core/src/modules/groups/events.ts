import { createEventEnvelope, Topics } from "@sa/events";

export function buildGroupJoinedEvent(params: {
  campaignId: number;
  actorId: string;
  chatId: string;
  chatType: "group" | "supergroup" | "channel";
}) {
  return {
    topic: Topics.SOCIAL_EVENTS,
    partitionKey: params.chatId,
    envelope: createEventEnvelope({
      type: params.chatType === "channel" ? "ChannelJoined" : "GroupJoined",
      campaignId: params.campaignId,
      actorId: params.actorId,
      payload: {
        chat_id: params.chatId,
        chat_type: params.chatType,
      },
    }),
  };
}
