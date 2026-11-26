import database from "infra/database.js";
//const database = require("infra/database.js");

const PORT = "http://localhost:3000";

// TODO: Missing /migration endpoint inside API

test.only("GET to /api/v1/migrations should return 200", async () => {
  const response = await fetch(`${PORT}/api/v1/migrations`);
  expect(response.status).toBe(200);

  const responseBody = await response.json();
  console.log("responseBody:", responseBody);
  expect(Array.isArray(responseBody)).toBe(true);
  expect(Array.isArray(responseBody.length)).toBeGreaterThan(0);
});
