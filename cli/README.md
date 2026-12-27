# Turborepo + Next.js + Hono template

Create a Turborepo with a Next.js 16 app, a Hono API on Bun, shadcn/ui, Tailwind CSS 4 and shared TypeScript types.

![The start page](https://raw.githubusercontent.com/vishkx/turbo-next-hono-template/main/.github/assets/start-page-light.png)

## Get started

You need [Bun](https://bun.com/docs/installation) 1.4 or newer, [Node.js](https://nodejs.org) 22 or newer, and Git.

```bash
bun create turbo-next-hono-template my-app
cd my-app
bun install
bun run dev
```

The web app opens at http://localhost:3001 and the API runs at http://localhost:3000. Start by editing `apps/web/src/app/page.tsx`.

If you use npm, run `npm create turbo-next-hono-template my-app` instead. To use the current folder, put `.` in place of `my-app`. The folder must be empty.

## What's included

Next.js 16 with the React Compiler, React 19, TanStack Query, a Hono API that shares its types with the web app, a shared shadcn/ui package with light and dark themes, API and page tests, ESLint and Prettier.

See the [full guide on GitHub](https://github.com/vishkx/turbo-next-hono-template#readme).

## License

[MIT](https://github.com/vishkx/turbo-next-hono-template/blob/main/LICENSE)
