import { randomUUID } from "node:crypto";
import {
  EventEnvelopeSchema,
  type DomainEventType,
  type EventEnvelope,
} from "@sa/contracts";

export function createEventEnvelope<TPayload extends Record<string, unknown>>(params: {
  type: DomainEventType;
  campaignId: number;
  actorId: string;
  payload: TPayload;
  schemaVersion?: number;
}): EventEnvelope<TPayload> {
  return {
    event_id: randomUUID(),
    type: params.type,
    campaign_id: params.campaignId,
    actor_id: params.actorId,
    occurred_at: new Date().toISOString(),
    schema_version: params.schemaVersion ?? 1,
    payload: params.payload,
  };
}

export function parseEventEnvelope(raw: string): EventEnvelope {
  const parsed = JSON.parse(raw) as unknown;
  return EventEnvelopeSchema.parse(parsed) as EventEnvelope;
}
