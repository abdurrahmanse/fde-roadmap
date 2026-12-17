import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Phase } from "@/modules/roadmap/types";

export function PhaseAdjacentNav({ prev, next }: { prev?: Phase; next?: Phase }) {
  return (
    <nav
      aria-label="Adjacent stages"
      className="flex flex-col gap-3 border-t border-line pt-8 xs:flex-row xs:items-center xs:justify-between"
    >
      {prev ? (
        <Link href={`/phases/${prev.slug}`} className="btn-secondary w-full xs:w-auto">
          <ArrowLeft size={15} aria-hidden />
          <span>
            {String(prev.order).padStart(2, "0")} · {prev.title}
          </span>
        </Link>
      ) : (
        <Link href="/roadmap" className="btn-secondary w-full xs:w-auto">
          <ArrowLeft size={15} aria-hidden />
          <span>Roadmap Blueprint</span>
        </Link>
      )}
      {next ? (
        <Link href={`/phases/${next.slug}`} className="btn-primary w-full xs:w-auto">
          <span>
            {String(next.order).padStart(2, "0")} · {next.title}
          </span>
          <ArrowRight size={15} aria-hidden />
        </Link>
      ) : (
        <Link href="/progress" className="btn-primary w-full xs:w-auto">
          <span>View Readiness Telemetry</span>
          <ArrowRight size={15} aria-hidden />
        </Link>
      )}
    </nav>
  );
}
