import { describe, it, expect } from "vitest";
import { evaluateDegradationLevel } from "./index.js";

describe("L0-L3 degradation evaluator", () => {
  it("transitions L0 -> L1 -> L2 -> L3 based on thresholds", () => {
    expect(
      evaluateDegradationLevel({
        p95LatencyMs: 120,
        errorRatePercent: 0.1,
        p1QueueLagSeconds: 1,
        dbLoadPercent: 25,
      }),
    ).toBe("L0");

    expect(
      evaluateDegradationLevel({
        p95LatencyMs: 1200,
        errorRatePercent: 0.5,
        p1QueueLagSeconds: 5,
        dbLoadPercent: 40,
      }),
    ).toBe("L1");

    expect(
      evaluateDegradationLevel({
        p95LatencyMs: 2500,
        errorRatePercent: 1,
        p1QueueLagSeconds: 10,
        dbLoadPercent: 50,
      }),
    ).toBe("L2");

    expect(
      evaluateDegradationLevel({
        p95LatencyMs: 500,
        errorRatePercent: 12,
        p1QueueLagSeconds: 400,
        dbLoadPercent: 95,
      }),
    ).toBe("L3");
  });
});
