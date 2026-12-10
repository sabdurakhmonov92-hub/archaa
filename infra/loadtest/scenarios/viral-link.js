import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 400,
  duration: "2m",
  thresholds: {
    http_req_duration: ["p(95)<250"],
  },
};

const BASE = __ENV.API_BASE_URL || "http://localhost:3000";

export default function () {
  const res = http.get(`${BASE}/v1/links/ref_100001`);
  check(res, { "link resolved 200": (r) => r.status === 200 });
  sleep(0.3);
}
