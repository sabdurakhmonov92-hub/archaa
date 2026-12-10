import { randomUUID } from "node:crypto";

export interface TraceContext {
  requestId: string;
  traceId: string;
  spanId: string;
}

export function createTraceContext(existingRequestId?: string, traceparent?: string): TraceContext {
  const requestId = existingRequestId && existingRequestId.length > 0 ? existingRequestId : randomUUID();
  let traceId = randomUUID().replace(/-/g, "");
  if (traceparent) {
    const parts = traceparent.split("-");
    if (parts.length >= 2 && parts[1] && parts[1].length === 32) {
      traceId = parts[1];
    }
  }
  const spanId = randomUUID().replace(/-/g, "").slice(0, 16);
  return { requestId, traceId, spanId };
}

export async function withSpan<T>(
  _name: string,
  fn: () => Promise<T>,
): Promise<T> {
  return fn();
}
