import Link from "next/link";
import type { Phase } from "@/modules/roadmap/types";

export function PhaseBreadcrumb({ phase }: { phase: Phase }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-subtle"
    >
      <Link href="/roadmap" className="transition-colors hover:text-ink">
        Roadmap
      </Link>
      <span>/</span>
      <span className="text-accent-text">
        Phase {String(phase.order).padStart(2, "0")} · {phase.title}
      </span>
    </nav>
  );
}
