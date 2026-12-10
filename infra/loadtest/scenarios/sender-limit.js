import http from "k6/http";
import { check } from "k6";

export const options = {
  vus: 50,
  duration: "1m",
};

const SENDER = __ENV.SENDER_BASE_URL || "http://localhost:3003";

export default function () {
  const res = http.get(`${SENDER}/healthz`);
  check(res, { "sender healthy": (r) => r.status === 200 });
}
