import next from "@repo/eslint-config/next";
import { defineConfig } from "eslint/config";

export default defineConfig([
  ...next,
  {
    rules: {
      // This package has no pages to check links against
      "@next/next/no-html-link-for-pages": "off",
      // shadcn/ui writes these files, and two of its components break this rule
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);
