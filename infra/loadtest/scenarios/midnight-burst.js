import http from "k6/http";
import { check } from "k6";

export const options = {
  scenarios: {
    midnight_reveal: {
      executor: "ramping-arrival-rate",
      startRate: 100,
      timeUnit: "1s",
      preAllocatedVUs: 500,
      maxVUs: 5000,
      stages: [
        { duration: "30s", target: 2500 },
        { duration: "2m", target: 5000 },
        { duration: "30s", target: 100 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ["p(95)<500"],
    http_req_failed: ["rate<0.02"],
  },
};

const SCHEDULER = __ENV.SCHEDULER_BASE_URL || "http://localhost:3004";

export default function () {
  const res = http.get(`${SCHEDULER}/manifests/manifest-2027.json`);
  check(res, { "manifest fetched or locked": (r) => r.status === 200 || r.status === 423 });
}
