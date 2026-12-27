#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const repo = "https://github.com/vishkx/turbo-next-hono-template.git";
// Only this repo needs these, not the projects made from it
const templateOnly = [
  ".git",
  ".github/workflows/publish.yml",
  "cli",
  "CODE_OF_CONDUCT.md",
];

const { name, version } = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);

function fail(message) {
  console.error(message);
  process.exit(1);
}

const target = process.argv[2];
if (!target || target.startsWith("-")) {
  fail(
    `Usage: bun create ${name.replace("create-", "")} <folder>\nUse "." for the current folder.`,
  );
}
if (existsSync(target) && readdirSync(target).length > 0) {
  fail(`"${target}" isn't empty. Choose a new or empty folder.`);
}

// Each version downloads the GitHub release with the same number
const clone = spawnSync(
  "git",
  [
    ...["-c", "advice.detachedHead=false", "clone", "--quiet", "--depth", "1"],
    ...["--branch", `v${version}`, repo, target],
  ],
  { stdio: "inherit" },
);
if (clone.error?.code === "ENOENT") {
  fail("Git is needed to download the template: https://git-scm.com");
}
if (clone.status !== 0) fail("Couldn't download the template.");

for (const item of templateOnly) {
  rmSync(path.join(target, item), { recursive: true, force: true });
}

console.log(`
Your project is ready. It uses Bun: https://bun.com

Next steps:`);
if (path.resolve(target) !== process.cwd()) console.log(`  cd ${target}`);
console.log("  bun install");
console.log("  bun run dev");
