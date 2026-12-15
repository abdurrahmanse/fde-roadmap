import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Tile } from "@/shared/ui/tile";
import { Card } from "@/shared/ui/card";
import { PageHeader } from "@/shared/ui/page-header";
import { SectionHeading } from "@/shared/ui/section-heading";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { DayFlow } from "@/modules/roadmap/components/day-flow";
import { DayChecklist } from "@/modules/timeline/components/day-checklist";
import { ResourceList } from "@/modules/phases/components/resource-list";
import { PhaseStats } from "@/modules/phases/components/phase-stats";
import { PhaseSubnav } from "@/modules/phases/components/phase-subnav";
import { getAdjacentPhases, getPhase, phases } from "@/modules/roadmap/data";

export function generateStaticParams() {
  return phases.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const phase = getPhase(slug);
  return phase ? { title: phase.title, description: phase.summary } : {};
}

export default async function PhasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const phase = getPhase(slug);
  if (!phase) notFound();
  const { prev, next } = getAdjacentPhases(slug);

  return (
    <>
      <Tile tone="parchment" className="pt-16 pb-14">
        <div className="mb-6 flex justify-center">
          <PhaseIcon icon={phase.icon} size="lg" />
        </div>
        <PageHeader
          eyebrow={`Phase ${String(phase.order).padStart(2, "0")} · Days ${phase.startDay}–${phase.endDay}`}
          title={phase.title}
          description={phase.summary}
        />
        <PhaseStats phase={phase} />
      </Tile>
      <PhaseSubnav phase={phase} />

      <Tile tone="light" id="overview">
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h2 className="t-tagline">What you will achieve</h2>
            <ul className="t-caption mt-4 space-y-2.5">
              {phase.outcomes.map((o) => (
                <li key={o} className="flex gap-2.5"><span className="mt-2 size-1 shrink-0 rounded-full bg-link" />{o}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="t-tagline">Skills covered</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {phase.skills.map((s) => (
                <span key={s} className="t-caption rounded-full border border-line bg-white px-3 py-1">{s}</span>
              ))}
            </div>
            {phase.prerequisites.length > 0 && (
              <p className="t-caption mt-5 text-fg-muted">
                Prerequisites:{" "}
                {phase.prerequisites.map((s, i) => (
                  <span key={s}>
                    {i > 0 && ", "}
                    <Link href={`/phases/${s}`} className="text-link">{phases.find((p) => p.slug === s)?.title}</Link>
                  </span>
                ))}
              </p>
            )}
          </Card>
        </div>
      </Tile>

      <Tile tone="parchment" id="days">
        <SectionHeading title="Day by day" description="Follow the flow, then check each day off as you finish its practice task." />
        <div className="mb-8"><DayFlow phase={phase} /></div>
        <DayChecklist days={phase.days} />
      </Tile>

      <Tile tone="dark" id="project">
        <SectionHeading title="Phase project" description="Ship this to lock the phase in." />
        <Card className="mx-auto max-w-3xl">
          <h3 className="t-display-md">{phase.project.title}</h3>
          <p className="t-lead mt-3 text-fg-muted">{phase.project.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {phase.project.deliverables.map((d) => (
              <li key={d} className="t-caption rounded-full border border-line px-3 py-1">{d}</li>
            ))}
          </ul>
        </Card>
      </Tile>

      <Tile tone="light" id="resources">
        <SectionHeading title="Resources" description="Curated, high-signal material for this phase." />
        <div className="mx-auto max-w-3xl"><ResourceList resources={phase.resources} /></div>
      </Tile>

      <Tile tone="parchment" className="py-12">
        <div className="flex items-center justify-between gap-4">
          {prev ? <Link href={`/phases/${prev.slug}`} className="text-link">&lsaquo; {prev.title}</Link> : <span />}
          {next ? <Link href={`/phases/${next.slug}`} className="text-link">{next.title} &rsaquo;</Link> : <Link href="/progress" className="text-link">View your progress &rsaquo;</Link>}
        </div>
      </Tile>
    </>
  );
}
