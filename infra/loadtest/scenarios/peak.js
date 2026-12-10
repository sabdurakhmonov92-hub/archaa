import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "2m", target: 1500 },
    { duration: "5m", target: 3000 },
    { duration: "1m", target: 0 },
  ],
  thresholds: {
    http_req_duration: ["p(95)<400"],
    http_req_failed: ["rate<0.02"],
  },
};

const BASE = __ENV.API_BASE_URL || "http://localhost:3000";

export default function () {
  const res = http.get(`${BASE}/v1/greetings/templates?lang=uz`);
  check(res, { "templates 200": (r) => r.status === 200 });
  sleep(0.5);
}
