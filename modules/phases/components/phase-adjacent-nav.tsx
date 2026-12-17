import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Phase } from "@/modules/roadmap/types";

export function PhaseAdjacentNav({ prev, next }: { prev?: Phase; next?: Phase }) {
  return (
    <nav
      aria-label="Adjacent phases"
      className="flex flex-col gap-3 border-t border-line pt-8 xs:flex-row xs:items-center xs:justify-between"
    >
      {prev ? (
        <Link href={`/phases/${prev.slug}`} className="btn-secondary w-full xs:w-auto">
          <ArrowLeft size={15} /> {prev.title}
        </Link>
      ) : (
        <Link href="/roadmap" className="btn-secondary w-full xs:w-auto">
          <ArrowLeft size={15} /> Roadmap
        </Link>
      )}
      {next ? (
        <Link href={`/phases/${next.slug}`} className="btn-primary w-full xs:w-auto">
          {next.title} <ArrowRight size={15} />
        </Link>
      ) : (
        <Link href="/progress" className="btn-primary w-full xs:w-auto">
          View Progress <ArrowRight size={15} />
        </Link>
      )}
    </nav>
  );
}
