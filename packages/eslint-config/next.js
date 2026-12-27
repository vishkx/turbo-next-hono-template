import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import turbo from "eslint-plugin-turbo";
import { defineConfig, globalIgnores } from "eslint/config";

// For Next.js apps and React packages
export default defineConfig([
  globalIgnores([".next/**", "next-env.d.ts"]),
  ...nextVitals,
  ...nextTs,
  turbo.configs["flat/recommended"],
]);
