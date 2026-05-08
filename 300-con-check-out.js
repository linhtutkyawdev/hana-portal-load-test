import http from "k6/http";
import { SharedArray } from "k6/data";

const tokens = new SharedArray("tokens", function () {
  return JSON.parse(open("./tokens.json"));
});

export const options = {
  scenarios: {
    single_hit_spike: {
      executor: "shared-iterations",
      vus: 30,        // 300 users
      iterations: 30, // total 300 requests
      maxDuration: "125s",
    },
  },
};

export default function () {
  const index = (__VU - 1) % tokens.length;
  const user = tokens[index];

  const res = http.post(
    "http://localhost:8069/api/attendance/check-out",
    JSON.stringify({
      latitude: 16.8073,
      longitude: 96.1405,
      mode: "at_office",
      office_id: 1349,
    }),
    {
      headers: {
        "Authorization": `Bearer ${user.token}`,
        "Content-Type": "application/json",
      },
    }
  );
  if (res.status !== 200) {
      console.log(JSON.stringify(res.body))
  }
}