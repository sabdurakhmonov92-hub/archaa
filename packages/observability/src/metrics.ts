import { Counter, Gauge, Histogram, Registry, collectDefaultMetrics } from "prom-client";

export const metricsRegistry = new Registry();
collectDefaultMetrics({ register: metricsRegistry });

export const httpRequestDuration = new Histogram({
  name: "sa_http_request_duration_seconds",
  help: "HTTP request latency in seconds",
  labelNames: ["method", "route", "status_code"] as const,
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2, 5],
  registers: [metricsRegistry],
});

export const httpRequestsTotal = new Counter({
  name: "sa_http_requests_total",
  help: "Total HTTP requests",
  labelNames: ["method", "route", "status_code"] as const,
  registers: [metricsRegistry],
});

export const dbQueryDuration = new Histogram({
  name: "sa_db_query_duration_seconds",
  help: "PostgreSQL query duration in seconds",
  labelNames: ["target", "operation"] as const,
  buckets: [0.002, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1],
  registers: [metricsRegistry],
});

export const eventBusLagSeconds = new Gauge({
  name: "sa_event_bus_lag_seconds",
  help: "Consumer lag in seconds",
  labelNames: ["group", "topic"] as const,
  registers: [metricsRegistry],
});

export const senderMessagesTotal = new Counter({
  name: "sa_sender_messages_total",
  help: "Telegram outbound messages by priority and outcome",
  labelNames: ["priority", "status"] as const,
  registers: [metricsRegistry],
});

export const degradationLevelGauge = new Gauge({
  name: "sa_degradation_level",
  help: "Current degradation level (0=L0, 1=L1, 2=L2, 3=L3)",
  registers: [metricsRegistry],
});
