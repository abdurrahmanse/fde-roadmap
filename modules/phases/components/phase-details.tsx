"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { PageHeader } from "@/shared/ui/page-header";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { SpotlightCard } from "@/shared/ui/card";
import { DayFlow } from "@/modules/roadmap/components/day-flow";
import { DayChecklist } from "@/modules/timeline/components/day-checklist";
import { getAdjacentPhases, getPhase } from "@/modules/roadmap/data";

export function PhaseDetails() {
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const phase = slug ? getPhase(slug) : undefined;

  if (!phase) {
    return (
      <section className="container-page flex min-h-[70dvh] flex-col items-center justify-center pt-28 text-center">
        <p className="font-mono text-xs tracking-widest text-accent-text uppercase">404</p>
        <h1 className="t-hero text-metallic mt-3">Phase not found.</h1>
        <p className="t-lead mt-4 max-w-md text-muted">
          Pick a phase from the roadmap to continue your journey.
        </p>
        <Link href="/roadmap" className="btn-primary mt-8">
          Open Roadmap <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  const { prev, next } = getAdjacentPhases(phase.slug);

  return (
    <>
      <PageHeader
        eyebrow={`Phase ${String(phase.order).padStart(2, "0")} · Days ${phase.startDay}–${phase.endDay} · ${phase.level}`}
        title={phase.title}
        description={phase.tagline}
      >
        <PhaseIcon icon={phase.icon} size="lg" active />
      </PageHeader>

      <section className="container-page mx-auto max-w-4xl space-y-10 pb-16">
        {/* Core outcomes */}
        <ul className="grid grid-cols-1 gap-4 xs:grid-cols-2 md:grid-cols-3">
          {phase.outcomes.map((o, i) => (
            <li key={o}>
              <SpotlightCard className="h-full p-5">
                <p className="font-mono text-[11px] text-accent-text">0{i + 1}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{o}</p>
              </SpotlightCard>
            </li>
          ))}
        </ul>

        {/* Day-by-day flow graph (desktop) + checklist */}
        <div className="space-y-5">
          <div className="flex items-baseline justify-between">
            <h2 className="t-heading text-ink">Day-by-day steps</h2>
            <span className="font-mono text-xs text-subtle">
              {phase.days.length} days · {phase.totalHours}h total
            </span>
          </div>
          <div className="hidden md:block">
            <DayFlow phase={phase} />
          </div>
          <DayChecklist days={phase.days} />
        </div>

        {/* Phase capstone project */}
        <SpotlightCard strong className="p-6 md:p-8">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-accent-text uppercase">
            <Sparkles size={14} aria-hidden /> Phase Project
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink">
            {phase.project.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{phase.project.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {phase.project.deliverables.map((d) => (
              <li
                key={d}
                className="rounded-full border border-indigo-400/30 bg-accent-soft px-3 py-1 text-xs text-accent-text"
              >
                {d}
              </li>
            ))}
          </ul>
        </SpotlightCard>

        {/* Previous / Next navigation */}
        <nav
          aria-label="Adjacent phases"
          className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8"
        >
          {prev ? (
            <Link href={`/phases/${prev.slug}`} className="btn-secondary">
              <ArrowLeft size={15} /> {prev.title}
            </Link>
          ) : (
            <Link href="/roadmap" className="btn-secondary">
              <ArrowLeft size={15} /> Roadmap
            </Link>
          )}
          {next ? (
            <Link href={`/phases/${next.slug}`} className="btn-primary">
              {next.title} <ArrowRight size={15} />
            </Link>
          ) : (
            <Link href="/progress" className="btn-primary">
              View Progress <ArrowRight size={15} />
            </Link>
          )}
        </nav>
      </section>
    </>
  );
}
