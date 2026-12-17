"use client";

import { use, useEffect } from "react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/shared/ui/page-header";
import { JsonLd } from "@/shared/ui/json-ld";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { buildPhaseJsonLd } from "@/shared/seo/schemas";
import { DayFlow } from "@/modules/roadmap/components/day-flow";
import { DayChecklist } from "@/modules/timeline/components/day-checklist";
import { getAdjacentPhases, getPhase } from "@/modules/roadmap/data";
import { PhaseBreadcrumb } from "./phase-breadcrumb";
import { PhasePrerequisites } from "./phase-prerequisites";
import { PhaseOutcomes } from "./phase-outcomes";
import { PhaseProgressBar } from "./phase-progress-bar";
import { PhaseProjectCard } from "./phase-project-card";
import { PhaseResourcesList } from "./phase-resources-list";
import { PhaseAdjacentNav } from "./phase-adjacent-nav";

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
      <PageHeader
        eyebrow={`Phase ${String(phase.order).padStart(2, "0")} · Days ${phase.startDay}–${phase.endDay} · ${phase.level}`}
        title={phase.title}
        description={phase.summary}
      >
        <PhaseIcon icon={phase.icon} size="lg" active />
      </PageHeader>

      <section className="container-page space-y-10 pb-16">
        <PhaseBreadcrumb phase={phase} />
        <PhasePrerequisites slugs={phase.prerequisites} />
        <PhaseOutcomes outcomes={phase.outcomes} />

        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="t-heading text-ink">Day-by-day steps</h2>
            <span className="font-mono text-xs text-subtle">
              {phase.days.length} days · {phase.totalHours}h total
            </span>
          </div>
          <PhaseProgressBar phase={phase} />
          <div className="hidden md:block">
            <DayFlow phase={phase} />
          </div>
          <DayChecklist days={phase.days} />
        </div>

        <PhaseProjectCard project={phase.project} />
        <PhaseResourcesList resources={phase.resources} />
        <PhaseAdjacentNav prev={prev} next={next} />
      </section>
    </>
  );
}
