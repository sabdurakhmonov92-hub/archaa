import { describe, it, expect } from "vitest";
import { createTraceContext, createLogger } from "./index.js";

describe("observability primitives", () => {
  it("extracts traceId from W3C traceparent", () => {
    const ctx = createTraceContext(
      "req-1",
      "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01",
    );
    expect(ctx.requestId).toBe("req-1");
    expect(ctx.traceId).toBe("4bf92f3577b34da6a3ce929d0e0e4736");
  });

  it("creates structured logger", () => {
    const log = createLogger("test-svc", "silent");
    expect(typeof log.info).toBe("function");
  });
});
