import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = (__ENV.BASE_URL || "http://127.0.0.1:3001").replace(/\/+$/, "");

if (/onrender\.com|vercel\.app|herokuapp\.com|railway\.app/i.test(BASE_URL)) {
  throw new Error(
    `[SAFETY BLOCK] Refusing to run k6 load test against production domain: ${BASE_URL}`,
  );
}

/**
 * Lưu ý cấu hình trước khi bắn tải từ 1 máy (cùng 1 IP 127.0.0.1):
 * - Mặc định Backend giới hạn THROTTLE_SHORT_LIMIT=120/s và THROTTLE_MEDIUM_LIMIT=3000/phút
 *   theo IP cho guest.
 * - Khi benchmark thông lượng thật của NestJS/PostgreSQL với 50 VU (~200-250 req/s từ 1 IP),
 *   khởi động Backend với:
 *   THROTTLE_SHORT_LIMIT=1000 THROTTLE_MEDIUM_LIMIT=25000 npm run start:prod
 */
export const options = {
  stages: [
    { duration: "10s", target: 10 },
    { duration: "10s", target: 30 },
    { duration: "10s", target: 50 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<300"],
  },
};

const ENDPOINTS = [
  "/api/health",
  "/api/vocabulary?level=N5&limit=20",
  "/api/kanji?level=N1&limit=20",
  "/api/search?q=taberu",
];

export default function () {
  for (const path of ENDPOINTS) {
    const res = http.get(`${BASE_URL}${path}`, {
      tags: { endpoint: path.split("?")[0] },
    });

    check(res, {
      "status is 200": (r) => r.status === 200,
    });
  }

  sleep(0.2);
}
