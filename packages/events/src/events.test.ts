import { describe, it, expect } from "vitest";
import { createEventEnvelope, parseEventEnvelope, Topics } from "./index.js";

describe("events envelope", () => {
  it("creates and parses valid event envelopes", () => {
    const env = createEventEnvelope({
      type: "CircleChanged",
      campaignId: 2027,
      actorId: "1001",
      payload: { owner_id: "1001", stage: 2, friends_count: 10 },
    });
    const parsed = parseEventEnvelope(JSON.stringify(env));
    expect(parsed.type).toBe("CircleChanged");
    expect(parsed.payload.stage).toBe(2);
    expect(Topics.CIRCLE_EVENTS).toBe("circle-events");
  });
});
