"use client";

import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { Reveal } from "@/shared/ui/reveal";
import { SectionHeading } from "@/shared/ui/section-heading";
import { cn } from "@/shared/lib/cn";
import { phases } from "@/modules/roadmap/data";
import { ProgressBar } from "./progress-bar";

export function StageMasteryGrid({ completed }: { completed: number[] }) {
  return (
    <section className="container-page py-8 sm:py-10 lg:py-12">
      <SectionHeading
        eyebrow="Stage Breakdown"
        icon={<Layers size={12} aria-hidden />}
        title="All ten stages at a glance."
        description="Open any stage directly to check off milestones and verify its Field Mission."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {phases.map((phase) => {
            const num = String(phase.order).padStart(2, "0");
            const done = phase.days.filter((d) => completed.includes(d.day)).length;
            const total = phase.days.length;
            const percent = Math.round((done / total) * 100);
            const complete = percent === 100;
            const started = done > 0 && !complete;

            return (
              <Link
                key={phase.slug}
                href={`/phases/${phase.slug}`}
                className="group block h-full rounded-2xl focus-visible:outline-2"
              >
                <SpotlightCard
                  interactive
                  className={cn(
                    "flex h-full flex-col justify-between p-4",
                    complete && "border-emerald-400/50 bg-emerald-500/[0.06]",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <PhaseIcon icon={phase.icon} size="sm" active={complete || started} />
                      <Badge
                        variant={complete ? "success" : started ? "accent" : "neutral"}
                        size="sm"
                      >
                        {complete ? "Done" : started ? "Active" : `${num}`}
                      </Badge>
                    </div>

                    <p className="mt-3 font-mono text-[10px] tracking-wider text-subtle uppercase">
                      {phase.years} · {phase.level}
                    </p>
                    <h3 className="mt-0.5 truncate font-display text-sm font-semibold text-ink">
                      {phase.shortTitle}
                    </h3>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-line pt-3">
                    <ProgressBar value={percent} label={`${phase.title} progress`} />
                    <div className="flex items-center justify-between font-mono text-[10px] text-muted tabular-nums">
                      <span>
                        {done}/{total} · {percent}%
                      </span>
                      <ArrowUpRight
                        size={12}
                        className="text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
