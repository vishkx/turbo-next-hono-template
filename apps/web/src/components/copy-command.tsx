"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@repo/ui/components/button";

type Props = { label: string; command: string };

export function CopyCommand({ label, command }: Props) {
  const copy = () =>
    navigator.clipboard
      .writeText(command)
      .then(() => toast.success("Command copied"))
      .catch(() => toast.error("Couldn't copy. Select the text instead."));

  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b py-3 last:border-b-0">
      <span>{label}</span>
      <span className="flex min-w-0 items-center gap-1">
        <code className="text-sm break-all text-muted-foreground">
          {command}
        </code>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={copy}
          aria-label={`Copy command: ${command}`}
        >
          <Copy />
        </Button>
      </span>
    </li>
  );
}
