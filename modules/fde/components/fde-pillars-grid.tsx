import Link from "next/link";
import { ArrowRight, ArrowUpRight, Hammer, Layers, Radar, RefreshCw } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { fdePillars } from "../data/content";

function PillarIcon({ step }: { step: string }) {
  switch (step) {
    case "01":
      return <Radar size={18} aria-hidden />;
    case "02":
      return <Hammer size={18} aria-hidden />;
    default:
      return <RefreshCw size={18} aria-hidden />;
  }
}

export function FdePillarsGrid() {
  return (
    <section className="container-page py-10 sm:py-14 lg:py-16">
      <SectionHeading
        eyebrow="Field Operating Loop"
        icon={<RefreshCw size={12} aria-hidden />}
        title="Discover. Deploy. Productize."
        description="Every customer engagement cycles through three tightly coupled phases."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {fdePillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="relative h-full">
            <SpotlightCard
              interactive
              featured={p.step === "02"}
              className="flex h-full flex-col justify-between p-5 xs:p-6"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500/70 via-cyan-400/70 to-transparent"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-sky-400/35 bg-accent-soft text-accent-text">
                    <PillarIcon step={p.step} />
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge variant="neutral" size="sm">
                      {p.output}
                    </Badge>
                    <span className="font-mono text-xs text-subtle">{p.step}</span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle">
                  <Layers size={12} className="text-accent-text" aria-hidden />
                  {p.stageSpan}
                </span>
                <Link
                  href={p.href}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-accent-text transition-colors hover:text-ink"
                >
                  <span>Inspect</span>
                  <ArrowUpRight size={13} aria-hidden />
                </Link>
              </div>
            </SpotlightCard>

            {i < fdePillars.length - 1 && (
              <span
                aria-hidden
                className="glass-strong pointer-events-none absolute top-1/2 -right-3.5 z-20 hidden size-7 -translate-y-1/2 place-items-center rounded-full border border-line-strong text-accent-text md:grid"
              >
                <ArrowRight size={13} />
              </span>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
