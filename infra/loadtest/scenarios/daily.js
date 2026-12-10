import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "1m", target: 200 },
    { duration: "3m", target: 500 },
    { duration: "1m", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<250"],
    http_req_failed: ["rate<0.01"],
  },
};

const BASE = __ENV.API_BASE_URL || "http://localhost:3000";

export default function () {
  const r1 = http.get(`${BASE}/v1/campaign`);
  check(r1, { "campaign 200": (r) => r.status === 200 });
  const r2 = http.get(`${BASE}/v1/leaderboards?type=region`);
  check(r2, { "lb 200": (r) => r.status === 200 });
  sleep(1);
}
