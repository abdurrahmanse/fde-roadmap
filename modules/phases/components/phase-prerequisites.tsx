import Link from "next/link";
import { GitMerge } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/cn";
import { phases } from "@/modules/roadmap/data";
import type { Phase } from "@/modules/roadmap/types";

export function PhasePrerequisites({
  slugs,
  align = "center",
}: {
  slugs: string[];
  align?: "center" | "left";
}) {
  const prereqPhases = slugs
    .map((s) => phases.find((p) => p.slug === s))
    .filter((p): p is Phase => Boolean(p));

  if (prereqPhases.length === 0) return null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 text-xs text-muted",
        align === "center" ? "justify-center" : "justify-start",
      )}
    >
      <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-subtle">
        <GitMerge size={13} className="text-accent-text" aria-hidden />
        Prerequisites:
      </span>
      {prereqPhases.map((pre) => (
        <Link key={pre.slug} href={`/phases/${pre.slug}`} className="rounded-full">
          <Badge
            variant="neutral"
            className="transition-colors hover:border-sky-400/40 hover:bg-accent-soft hover:text-ink"
          >
            {String(pre.order).padStart(2, "0")} · {pre.title}
          </Badge>
        </Link>
      ))}
    </div>
  );
}
