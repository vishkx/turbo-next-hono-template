"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

import { Button } from "@repo/ui/components/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = ({ currentTarget }: MouseEvent<HTMLButtonElement>) => {
    const change = () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return change();

    // Reveals the new theme in a circle that grows from the button
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const center = `${left + width / 2}px ${top + height / 2}px`;
    document
      .startViewTransition(() => flushSync(change))
      .ready.then(() =>
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0 at ${center})`,
              `circle(150vmax at ${center})`,
            ],
          },
          {
            duration: 500,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          },
        ),
      )
      .catch(() => {}); // Another click can cut the animation short
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label="Switch between light and dark"
    >
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
    </Button>
  );
}
