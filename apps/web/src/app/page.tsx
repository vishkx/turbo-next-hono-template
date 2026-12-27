import { CopyCommand } from "@/components/copy-command";
import { RequestPath } from "@/components/request-path";
import { StackList } from "@/components/stack-list";
import { ThemeToggle } from "@/components/theme-toggle";
import { tools, webApp } from "@/lib/stack";

const commands = [
  {
    label: "Add a component",
    command: "bunx shadcn@latest add dialog -c packages/ui",
  },
  { label: "Run all tests", command: "bun run test" },
  { label: "Build every app", command: "bun run build" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <header className="flex items-center justify-between py-6">
        <span className="font-semibold">Turborepo starter</span>
        <ThemeToggle />
      </header>

      <main className="space-y-16 pt-8 pb-24 sm:pt-14">
        <div className="max-w-3xl space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Your apps are running
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            Open{" "}
            <code className="text-base text-foreground">
              apps/web/src/app/page.tsx
            </code>{" "}
            and start editing. Changes show here as soon as you save.
          </p>
        </div>

        <RequestPath />

        <StackList title="Web app" items={webApp} />
        <StackList title="API and tools" items={tools} />

        <section className="grid gap-4 md:grid-cols-[10rem_1fr] md:gap-8">
          <h2 className="text-2xl font-semibold">Next steps</h2>
          <ul>
            {commands.map((item) => (
              <CopyCommand key={item.command} {...item} />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
