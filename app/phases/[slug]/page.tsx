import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { PageHeader } from "@/shared/ui/page-header";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { SpotlightCard } from "@/shared/ui/card";
import { DayFlow } from "@/modules/roadmap/components/day-flow";
import { DayChecklist } from "@/modules/timeline/components/day-checklist";
import { getAdjacentPhases, getPhase, phases } from "@/modules/roadmap/data";

export function generateStaticParams() {
  return phases.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const phase = getPhase(slug);
  return phase ? { title: phase.title, description: phase.tagline } : {};
}

export default async function PhasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const phase = getPhase(slug);
  if (!phase) notFound();
  const { prev, next } = getAdjacentPhases(slug);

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
                <p className="font-mono text-[11px] text-indigo-400">0{i + 1}</p>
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
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-indigo-400 uppercase">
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
