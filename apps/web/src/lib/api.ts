import type { AppType } from "api";
import { hc } from "hono/client";

// Knows every route in apps/api, with its input and its answer
export const api = hc<AppType>(
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
);
