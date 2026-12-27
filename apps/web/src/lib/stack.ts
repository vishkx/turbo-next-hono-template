import root from "../../../../package.json";
import ui from "../../../../packages/ui/package.json";
import api from "../../../api/package.json";
import web from "../../package.json";

const version = (range: string) => range.replace(/^\D*/, "");

export type StackItem = {
  name: string;
  role: string;
  version?: string;
  icon: string;
  /** Lightens logos that would be too dark in the dark theme */
  adapt?: boolean;
  href: string;
};

export const webApp: StackItem[] = [
  {
    name: "Next.js",
    role: "Pages and build",
    version: version(web.dependencies.next),
    icon: "/stack/nextjs.svg",
    adapt: true,
    href: "https://nextjs.org",
  },
  {
    name: "React",
    role: "User interface",
    version: version(web.dependencies.react),
    icon: "/stack/react.svg",
    href: "https://react.dev",
  },
  {
    name: "TanStack Query",
    role: "Requests and caching",
    version: version(web.dependencies["@tanstack/react-query"]),
    icon: "/stack/tanstack-query.svg",
    href: "https://tanstack.com/query",
  },
  {
    name: "Tailwind CSS",
    role: "Styling",
    version: version(ui.devDependencies.tailwindcss),
    icon: "/stack/tailwindcss.svg",
    href: "https://tailwindcss.com",
  },
  {
    name: "shadcn/ui",
    role: "Components you can edit",
    icon: "/stack/shadcn.svg",
    adapt: true,
    href: "https://ui.shadcn.com",
  },
  {
    name: "Lucide",
    role: "Icons",
    version: version(web.dependencies["lucide-react"]),
    icon: "/stack/lucide.svg",
    href: "https://lucide.dev",
  },
];

export const tools: StackItem[] = [
  {
    name: "Hono",
    role: "API routes",
    version: version(api.dependencies.hono),
    icon: "/stack/hono.svg",
    href: "https://hono.dev",
  },
  {
    name: "Bun",
    role: "API server, packages and tests",
    version: version(root.packageManager),
    icon: "/stack/bun.svg",
    href: "https://bun.com",
  },
  {
    name: "Turborepo",
    role: "Runs tasks in every app",
    version: version(root.devDependencies.turbo),
    icon: "/stack/turborepo.svg",
    href: "https://turborepo.com",
  },
  {
    name: "TypeScript",
    role: "Types shared by both apps",
    version: version(web.devDependencies.typescript),
    icon: "/stack/typescript.svg",
    href: "https://www.typescriptlang.org",
  },
];
