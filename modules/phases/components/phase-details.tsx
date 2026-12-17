"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCheck,
  FileText,
  GraduationCap,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/shared/ui/page-header";
import { Badge } from "@/shared/ui/badge";
import { JsonLd } from "@/shared/ui/json-ld";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { SpotlightCard } from "@/shared/ui/card";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import { useProgress } from "@/modules/progress/store";
import { DayFlow } from "@/modules/roadmap/components/day-flow";
import { DayChecklist } from "@/modules/timeline/components/day-checklist";
import { getAdjacentPhases, getPhase, phases } from "@/modules/roadmap/data";
import { siteConfig } from "@/shared/config/site";
import type { Resource } from "@/modules/roadmap/types";

const resourceKindLabel: Record<Resource["kind"], string> = {
  docs: "Docs",
  course: "Course",
  video: "Video",
  book: "Book",
  tool: "Tool",
};

function ResourceKindIcon({ kind }: { kind: Resource["kind"] }) {
  const props = { size: 16, className: "text-accent-text", "aria-hidden": true as const };
  switch (kind) {
    case "docs":
      return <FileText {...props} />;
    case "course":
      return <GraduationCap {...props} />;
    case "video":
      return <PlayCircle {...props} />;
    case "book":
      return <BookOpen {...props} />;
    case "tool":
      return <Wrench {...props} />;
  }
}

async function celebratePhase() {
  const { default: confetti } = await import("canvas-confetti");
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.7 },
    colors: ["#6366f1", "#818cf8", "#a78bfa", "#ffffff"],
  });
}

export function PhaseDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const phase = getPhase(slug);
  if (!phase) notFound();

  const { prev, next } = getAdjacentPhases(phase.slug);
  const { done, total, percent } = usePhaseProgress(phase);
  const setDaysComplete = useProgress((s) => s.setDaysComplete);
  const allComplete = done === total;

  useEffect(() => {
    document.title = `${phase.title} · FDE Roadmap`;
  }, [phase.title]);

  const prereqPhases = phase.prerequisites
    .map((s) => phases.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Roadmap",
            item: `${siteConfig.url}/roadmap`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: phase.title,
            item: `${siteConfig.url}/phases/${phase.slug}`,
          },
        ],
      },
      {
        "@type": "LearningResource",
        name: `Phase ${String(phase.order).padStart(2, "0")}: ${phase.title}`,
        description: phase.summary,
        educationalLevel: phase.level,
        timeRequired: `PT${phase.totalHours}H`,
        teaches: phase.skills,
        url: `${siteConfig.url}/phases/${phase.slug}`,
      },
    ],
  };

  const onToggleAll = () => {
    const dayNumbers = phase.days.map((d) => d.day);
    if (allComplete) {
      setDaysComplete(dayNumbers, false);
      toast(`Cleared ${phase.title}`);
    } else {
      setDaysComplete(dayNumbers, true);
      toast.success(`Phase complete: ${phase.title}`);
      void celebratePhase();
    }
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader
        eyebrow={`Phase ${String(phase.order).padStart(2, "0")} · Days ${phase.startDay}–${phase.endDay} · ${phase.level}`}
        title={phase.title}
        description={phase.summary}
      >
        <PhaseIcon icon={phase.icon} size="lg" active />
      </PageHeader>

      <section className="container-page space-y-10 pb-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-subtle"
        >
          <Link href="/roadmap" className="transition-colors hover:text-ink">
            Roadmap
          </Link>
          <span>/</span>
          <span className="text-accent-text">
            Phase {String(phase.order).padStart(2, "0")} · {phase.title}
          </span>
        </nav>

        {prereqPhases.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
            <span className="font-mono uppercase tracking-wider text-subtle">Prerequisites:</span>
            {prereqPhases.map((pre) => (
              <Link key={pre.slug} href={`/phases/${pre.slug}`} className="rounded-full">
                <Badge
                  variant="neutral"
                  className="transition-colors hover:border-indigo-400/40 hover:bg-accent-soft hover:text-ink"
                >
                  {String(pre.order).padStart(2, "0")} · {pre.title}
                </Badge>
              </Link>
            ))}
          </div>
        )}

        {/* Core outcomes */}
        <ul className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 xs:gap-4 lg:grid-cols-3">
          {phase.outcomes.map((o, i) => (
            <li key={o} className="xs:last:col-span-2 lg:last:col-span-1">
              <SpotlightCard className="h-full p-5">
                <p className="font-mono text-[11px] text-accent-text">0{i + 1}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{o}</p>
              </SpotlightCard>
            </li>
          ))}
        </ul>

        {/* Day-by-day flow graph (desktop) + progress bar + checklist */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="t-heading text-ink">Day-by-day steps</h2>
            <span className="font-mono text-xs text-subtle">
              {phase.days.length} days · {phase.totalHours}h total
            </span>
          </div>

          <SpotlightCard className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-muted">Phase progress</span>
                <span className="text-ink tabular-nums">
                  {done}/{total} days ({percent}%)
                </span>
              </div>
              <ProgressBar value={percent} label={`${phase.title} progress`} />
            </div>
            <button
              type="button"
              onClick={onToggleAll}
              className="btn-secondary w-full shrink-0 !px-4 !py-2 !text-xs sm:w-auto"
            >
              {allComplete ? (
                <>
                  <RotateCcw size={13} aria-hidden /> Clear phase
                </>
              ) : (
                <>
                  <CheckCheck size={14} aria-hidden /> Mark all complete
                </>
              )}
            </button>
          </SpotlightCard>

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
              <li key={d}>
                <Badge variant="accent">{d}</Badge>
              </li>
            ))}
          </ul>
        </SpotlightCard>

        {/* Curated resources */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-accent-text uppercase">
            <BookOpen size={14} aria-hidden /> Curated Resources
          </div>
          <ul className="glass divide-y divide-line overflow-hidden rounded-2xl">
            {phase.resources.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 p-4 transition-colors hover:bg-pill-bg sm:px-5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-pill-bg">
                      <ResourceKindIcon kind={r.kind} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink transition-colors group-hover:text-accent-text">
                        {r.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-subtle">
                        {resourceKindLabel[r.kind]} · {r.free ? "Free" : "Paid"}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Previous / Next navigation */}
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
      </section>
    </>
  );
}
