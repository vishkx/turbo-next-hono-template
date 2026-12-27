import { expect, test } from "bun:test";

import app from "../src";

const ask = (path: string, origin = "http://localhost:3001") =>
  app.request(path, { headers: { Origin: origin } });

test("lists the products", async () => {
  const response = await ask("/products");

  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    products: [{ id: 1, title: "Notebook" }, {}, {}, {}],
  });
});

test("answers the health check", async () => {
  expect(await (await ask("/health")).json()).toEqual({ status: "ok" });
});

test("lets only the web app read answers in a browser", async () => {
  const header = "Access-Control-Allow-Origin";

  expect((await ask("/products")).headers.get(header)).toBe(
    "http://localhost:3001",
  );
  expect(
    (await ask("/products", "https://example.com")).headers.get(header),
  ).toBeNull();
});
