import Image from "next/image";

import type { StackItem } from "@/lib/stack";
import { cn } from "@repo/ui/lib/utils";

type Props = { title: string; items: StackItem[] };

export function StackList({ title, items }: Props) {
  return (
    <section className="grid gap-4 md:grid-cols-[10rem_1fr] md:gap-8">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="grid overflow-hidden rounded-lg border bg-card sm:grid-cols-2">
        {items.map(({ name, role, version, icon, href, adapt }) => (
          <li key={name} className="-mr-px -mb-px border-r border-b">
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full items-center gap-4 p-5 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <Image
                src={icon}
                alt=""
                width={40}
                height={40}
                className={cn("size-10 shrink-0", adapt && "dark:invert")}
              />
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-semibold group-hover:underline group-hover:underline-offset-4">
                    {name}
                  </span>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {version}
                  </span>
                </span>
                <span className="block text-sm text-muted-foreground">
                  {role}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
