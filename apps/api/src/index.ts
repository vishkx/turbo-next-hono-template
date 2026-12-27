import { Hono } from "hono";
import { cors } from "hono/cors";

const origin = process.env.CORS_ORIGIN?.split(",") ?? "http://localhost:3001";

// Demo data for the start page
const products = [
  { id: 1, title: "Notebook" },
  { id: 2, title: "Desk lamp" },
  { id: 3, title: "Mechanical keyboard" },
  { id: 4, title: "Coffee mug" },
];

// Keep adding routes to this chain, so that the web app knows their types
const app = new Hono()
  .use(cors({ origin }))
  .get("/", (c) => c.text("API is running"))
  .get("/health", (c) => c.json({ status: "ok" }))
  .get("/products", (c) => c.json({ products }));

export type AppType = typeof app;

// Bun serves this on PORT, or on 3000 if it isn't set
export default app;
