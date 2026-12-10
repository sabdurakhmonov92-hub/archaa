import { describe, it, expect } from "vitest";
import {
  CreateQuizRequestSchema,
  CreateLetterRequestSchema,
  EventEnvelopeSchema,
  extractShardId,
} from "./index.js";

describe("contracts validation", () => {
  it("validates quiz creation and extracts shard from numeric string ID", () => {
    const parsed = CreateQuizRequestSchema.parse({
      answers: [
        { questionId: 1, selectedIndex: 0 },
        { questionId: 2, selectedIndex: 1 },
        { questionId: 3, selectedIndex: 2 },
        { questionId: 4, selectedIndex: 3 },
        { questionId: 5, selectedIndex: 0 },
      ],
      selfWordId: 12,
      lang: "uz",
    });
    expect(parsed.answers).toHaveLength(5);
    expect(extractShardId("4096")).toBe(1);
  });

  it("validates encrypted letter creation and event envelope", () => {
    const letter = CreateLetterRequestSchema.parse({
      toUserId: "123456",
      text: "Yangi yilingiz bilan!",
      hintType: "emoji",
      hintText: "🎄",
    });
    expect(letter.hintType).toBe("emoji");

    const env = EventEnvelopeSchema.parse({
      event_id: "550e8400-e29b-41d4-a716-446655440000",
      type: "QuizCreated",
      campaign_id: 2027,
      actor_id: "123456",
      occurred_at: new Date().toISOString(),
      schema_version: 1,
      payload: { quiz_id: "999" },
    });
    expect(env.type).toBe("QuizCreated");
  });
});
