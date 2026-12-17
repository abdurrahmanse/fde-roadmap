import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { phases } from "@/modules/roadmap/data";
import { PhaseGlyph } from "@/shared/lib/icons";
import { Reveal } from "@/shared/ui/reveal";

/** Interactive 10-phase icon ribbon giving a visual bird's-eye map of the full stack. */
export function StackRibbon() {
  return (
    <section aria-label="Curriculum icon map" className="container-page pb-6 sm:pb-10">
      <Reveal>
        <div className="glass flex items-center gap-1.5 overflow-x-auto rounded-2xl px-3 py-3 sm:justify-between sm:px-4">
          {phases.map((phase, index) => (
            <div key={phase.slug} className="flex shrink-0 items-center gap-1.5">
              <Link
                href={`/phases/${phase.slug}`}
                title={`Phase ${String(phase.order).padStart(2, "0")}: ${phase.title}`}
                className="group flex items-center gap-2 rounded-xl border border-transparent px-2.5 py-1.5 transition-all hover:border-sky-400/35 hover:bg-accent-soft"
              >
                <span className="grid size-7 place-items-center rounded-lg border border-line bg-pill-bg text-accent-text transition-transform duration-200 group-hover:scale-105 group-hover:border-sky-400/45">
                  <PhaseGlyph name={phase.icon} size={14} aria-hidden />
                </span>
                <span className="font-mono text-[11px] text-subtle transition-colors group-hover:text-ink">
                  {String(phase.order).padStart(2, "0")}
                </span>
                <span className="hidden text-xs font-medium text-muted transition-colors group-hover:text-ink xl:inline">
                  {phase.title.split(" ")[0]}
                </span>
              </Link>
              {index < phases.length - 1 && (
                <ChevronRight size={13} className="shrink-0 text-subtle/50" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
