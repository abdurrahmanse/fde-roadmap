import Link from "next/link";
import { ChevronRight, Map } from "lucide-react";
import type { Phase } from "@/modules/roadmap/types";

export function PhaseBreadcrumb({ phase }: { phase: Phase }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-subtle"
    >
      <Link
        href="/roadmap"
        className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
      >
        <Map size={13} aria-hidden />
        <span>Roadmap</span>
      </Link>
      <ChevronRight size={13} aria-hidden />
      <span className="text-accent-text">
        Stage {String(phase.order).padStart(2, "0")} · {phase.title}
      </span>
    </nav>
  );
}
