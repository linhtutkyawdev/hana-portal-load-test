import http from "k6/http";
import { SharedArray } from "k6/data";

const tokens = new SharedArray("tokens", function () {
  return JSON.parse(open("./tokens.json"));
});

export const options = {
  scenarios: {
    single_hit_spike: {
      executor: "shared-iterations",
      vus: 10,        // 300 users
      iterations: 10, // total 300 requests
      maxDuration: "30s",
    },
  },
};

export default function () {
  const index = (__VU - 1) % tokens.length;
  const user = tokens[index];

  http.post(
    "http://localhost:8069/api/attendance/check-in",
    JSON.stringify({
      latitude: 16.8073,
      longitude: 96.1405,
      mode: "at_office",
      office_id: 1349
    }),
    {
      headers: {
        "Authorization": `Bearer ${user.token}`,
        "Content-Type": "application/json",
      },
    }
  );
}