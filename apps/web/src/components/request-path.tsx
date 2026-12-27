"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { api } from "@/lib/api";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";

const stops = [
  {
    name: "Next.js",
    detail: "The page asks for products",
    icon: "/stack/nextjs.svg",
    adapt: true,
  },
  {
    name: "TanStack Query",
    detail: "Tracks and caches the request",
    icon: "/stack/tanstack-query.svg",
  },
  {
    name: "Hono",
    detail: "Answers from apps/api",
    icon: "/stack/hono.svg",
  },
];

async function getProducts() {
  const start = performance.now();
  const response = await api.products.$get();
  if (!response.ok) throw new Error(`The API answered ${response.status}`);
  const { products } = await response.json();
  return {
    products,
    code: response.status,
    ms: Math.round(performance.now() - start),
  };
}

// Shows the route a request takes through the stack, with its real result.
export function RequestPath() {
  const [count, setCount] = useState(1);
  const { data, isError, isFetching, refetch } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    retry: false,
  });

  const send = () => {
    setCount(count + 1);
    refetch();
  };

  return (
    <section
      aria-labelledby="request-title"
      className="rounded-xl border bg-card p-6 text-card-foreground shadow-sm sm:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="request-title" className="text-2xl font-semibold">
          Follow a request through your apps
        </h2>
        <Button size="lg" onClick={send} disabled={isFetching}>
          Send a request
        </Button>
      </div>

      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="absolute top-8 right-8 left-8 hidden h-px bg-border sm:block"
        >
          <span
            key={count}
            className="absolute -top-1 size-2.25 -translate-x-1/2 animate-travel rounded-full bg-foreground motion-reduce:hidden"
          />
        </div>
        <ol className="relative flex flex-col gap-6 sm:flex-row sm:justify-between">
          {stops.map(({ name, detail, icon, adapt }) => (
            <li
              key={name}
              className="flex items-center gap-4 sm:max-w-56 sm:flex-col sm:items-start sm:not-first:not-last:items-center sm:not-first:not-last:text-center sm:last:items-end sm:last:text-right"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-lg border bg-background">
                <Image
                  src={icon}
                  alt=""
                  width={36}
                  height={36}
                  className={cn("size-9", adapt && "dark:invert")}
                />
              </span>
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="block text-sm text-muted-foreground">
                  {detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div
        role="status"
        className="mt-10 flex min-h-14 flex-wrap items-center gap-2 border-t pt-6"
      >
        {isError ? (
          <p>
            No answer from the API. Start it with bun run dev, then send another
            request.
          </p>
        ) : (
          data && (
            <>
              <Badge className="tabular-nums">
                {data.code} in {data.ms} ms
              </Badge>
              {data.products.map(({ id, title }) => (
                <Badge key={id} variant="secondary">
                  {title}
                </Badge>
              ))}
            </>
          )
        )}
      </div>
    </section>
  );
}
