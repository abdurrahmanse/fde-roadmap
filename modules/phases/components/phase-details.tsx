"use client";

import { use, useEffect } from "react";
import { notFound } from "next/navigation";
import { Target } from "lucide-react";
import { SectionDivider } from "@/shared/ui/divider";
import { JsonLd } from "@/shared/ui/json-ld";
import { buildPhaseJsonLd } from "@/shared/seo/schemas";
import { DayFlow } from "@/modules/roadmap/components/day-flow";
import { DayChecklist } from "@/modules/timeline/components/day-checklist";
import { getAdjacentPhases, getPhase } from "@/modules/roadmap/data";
import { PhaseAdjacentNav } from "./phase-adjacent-nav";
import { PhaseHero } from "./phase-hero";
import { PhaseOutcomes } from "./phase-outcomes";
import { PhaseProgressBar } from "./phase-progress-bar";
import { PhaseProjectCard } from "./phase-project-card";
import { PhaseResourcesList } from "./phase-resources-list";

export function PhaseDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const phase = getPhase(slug);
  if (!phase) notFound();

  const { prev, next } = getAdjacentPhases(phase.slug);

  useEffect(() => {
    document.title = `${phase.title} · FDE Roadmap`;
  }, [phase.title]);

  return (
    <>
      <JsonLd data={buildPhaseJsonLd(phase)} />
      <PhaseHero phase={phase} />
      <SectionDivider />

      <section className="container-page space-y-10 py-10 sm:space-y-12 sm:py-12 pb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-accent-text uppercase">
            <Target size={14} aria-hidden /> Key Outcomes
          </div>
          <PhaseOutcomes outcomes={phase.outcomes} />
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="t-heading text-ink">Field Milestones</h2>
            <span className="font-mono text-xs text-subtle">
              {phase.days.length} milestones · {phase.totalHours}h total
            </span>
          </div>
          <PhaseProgressBar phase={phase} />
          <div className="hidden md:block">
            <DayFlow phase={phase} />
          </div>
          <DayChecklist days={phase.days} />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PhaseProjectCard project={phase.project} />
          </div>
          <div className="lg:col-span-7">
            <PhaseResourcesList resources={phase.resources} />
          </div>
        </div>

        <PhaseAdjacentNav prev={prev} next={next} />
      </section>
    </>
  );
}
