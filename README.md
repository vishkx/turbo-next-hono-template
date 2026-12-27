# Turborepo + Next.js + Hono template

[![build](https://github.com/vishkx/turbo-next-hono-template/actions/workflows/build.yml/badge.svg)](https://github.com/vishkx/turbo-next-hono-template/actions/workflows/build.yml)
[![npm](https://img.shields.io/npm/v/create-turbo-next-hono-template)](https://www.npmjs.com/package/create-turbo-next-hono-template)
[![License: MIT](https://img.shields.io/github/license/vishkx/turbo-next-hono-template)](LICENSE)

A monorepo starter with a Next.js web app, a Hono API and shared components. The web app knows the type of every API route, so a mistake shows in your editor before you run anything.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/start-page-dark.png" />
  <img src=".github/assets/start-page-light.png" alt="The start page: a live request from the web app to the API, with the logo and version of each tool below it" />
</picture>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/lighthouse-dark.png" />
    <img src=".github/assets/lighthouse-light.png" width="480" alt="Lighthouse scores: performance 100, accessibility 100, best practices 100 and SEO 100" />
  </picture>
  <br />
  Lighthouse scores for the start page on desktop, measured locally in December 2026. On mobile, performance is 99 and the rest are 100.
</p>

## What's included

| Part              | Tools                                                                                                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Web app           | [Next.js 16](https://nextjs.org) with [React Compiler](https://react.dev/learn/react-compiler), [React 19](https://react.dev) and [TanStack Query](https://tanstack.com/query) |
| API               | [Hono](https://hono.dev) on [Bun](https://bun.com)                                                                                                                             |
| Shared components | [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com), with light and dark themes                                                                   |
| Monorepo          | [Turborepo](https://turborepo.com) and Bun workspaces                                                                                                                          |
| Checks            | [TypeScript](https://www.typescriptlang.org), Bun's test runner, ESLint and Prettier                                                                                           |

## Get started

You need [Bun](https://bun.com/docs/installation) 1.4 or newer and [Node.js](https://nodejs.org) 22 or newer. Bun runs the API and installs the packages. Next.js runs on Node.js.

```bash
bun create turbo-next-hono-template my-app
cd my-app
bun install
bun run dev
```

The web app opens at http://localhost:3001 and the API runs at http://localhost:3000. Start by editing `apps/web/src/app/page.tsx`.

If you use npm, run `npm create turbo-next-hono-template my-app` instead of the first command.

## Scripts

Run these from the project's root folder. Turborepo runs each one in every app and package, and skips work that hasn't changed.

| Command             | What it does                            |
| ------------------- | --------------------------------------- |
| `bun run dev`       | Starts the web app and the API together |
| `bun run build`     | Builds both apps                        |
| `bun run start`     | Serves the built apps                   |
| `bun run test`      | Runs the API and page tests             |
| `bun run lint`      | Checks the code with ESLint             |
| `bun run typecheck` | Checks the types                        |
| `bun run format`    | Formats the code with Prettier          |

To run a script for one app, add its name: `bun run dev --filter=web`.

## Project structure

```text
apps/
  api/                 Hono API, on port 3000
    src/index.ts       Routes
    test/              API tests
  web/                 Next.js app, on port 3001
    src/app/           One folder per page
    src/components/    Providers, theme button and start page parts
    src/lib/api.ts     Typed API client
    test/              Page tests
packages/
  ui/                  Shared components and theme
    src/components/    shadcn/ui components, yours to edit
    src/styles/        Tailwind and theme colors
  eslint-config/       Shared ESLint rules
  typescript-config/   Shared TypeScript settings
turbo.json             Tasks that Turborepo runs
```

## Common tasks

**Add an API route.** Add it to the chain in `apps/api/src/index.ts`:

```ts
  .get("/hello/:name", (c) => c.json({ message: `Hello ${c.req.param("name")}` }))
```

Then call it from the web app. Your editor completes the route, its input and its answer:

```ts
import { api } from "@/lib/api";

const response = await api.hello[":name"].$get({ param: { name: "Ada" } });
const { message } = await response.json();
```

**Add shadcn/ui components.** They live in `packages/ui`, where every app can use them. Add one by name, or use `--all` for the whole set:

```bash
bunx shadcn@latest add dialog -c packages/ui
```

```tsx
import { Dialog } from "@repo/ui/components/dialog";
```

**Add a package.** Install it in the app that needs it: `bun add zod --cwd apps/api`.

**Change the theme.** Pick one at [ui.shadcn.com/themes](https://ui.shadcn.com/themes) and paste its variables into `packages/ui/src/styles/globals.css`. Light and dark switching uses [next-themes](https://github.com/pacocoursey/next-themes).

## Put it online

The two apps can run on different hosts. Each one has a `.env.example` file that lists its settings.

| Setting               | App   | What to enter                                                |
| --------------------- | ----- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL` | `web` | The address of your API. Set it before you build.            |
| `CORS_ORIGIN`         | `api` | The address of your web app, so browsers let it read the API |
| `PORT`                | `api` | The port to listen on. Most hosts set this one for you.      |

For the web app, import your project at [vercel.com/new](https://vercel.com/new) and choose `apps/web` as the root directory. The API runs anywhere that Bun does: build it with `bun run build --filter=api`, then start it with `bun apps/api/dist/index.js`.

## Credits

Logos on the start page come from [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org), and belong to their owners.

## License

[MIT](LICENSE)
