"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  GitBranch,
  Layers,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { PhaseGlyph } from "@/shared/lib/icons";
import { useMounted } from "@/shared/lib/use-mounted";
import { cn } from "@/shared/lib/cn";
import { useNextStep } from "@/modules/progress/hooks";
import { useProgress } from "@/modules/progress/store";
import { phases, totalDays, totalHours } from "../data";
import { roadmapHeroCopy } from "../data/roadmap-page";
import { ReadinessRing } from "./readiness-ring";

interface RoadmapHeroProps {
  onJumpToGraph: () => void;
}

/** Asymmetric Mission Control Hero with live FDE Readiness HUD and 10-stage rail. */
export function RoadmapHero({ onJumpToGraph }: RoadmapHeroProps) {
  const { href, label, completedCount, percent, hoursDone, currentTier, tierYears } =
    useNextStep();
  const completed = useProgress((s) => s.completed);
  const mounted = useMounted();
  const activeCompleted = mounted ? completed : [];

  return (
    <header className="container-page pt-24 pb-10 xs:pt-28 sm:pt-32 sm:pb-12 md:pt-36 lg:pb-16">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <Badge
            variant="accent"
            dot
            icon={<Compass size={12} aria-hidden />}
            className="mb-5 uppercase tracking-wider"
          >
            {roadmapHeroCopy.eyebrow}
          </Badge>

          <h1 className="t-hero max-w-3xl text-balance">
            <span className="text-metallic">{roadmapHeroCopy.titlePrefix}</span>
            <span className="text-electric">{roadmapHeroCopy.titleHighlight}</span>
          </h1>

          <p className="t-lead mt-4 max-w-xl text-pretty text-muted sm:mt-5">
            {roadmapHeroCopy.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={href} className="btn-primary">
              <span>{label}</span>
              <ArrowRight size={15} aria-hidden />
            </Link>

            <button type="button" onClick={onJumpToGraph} className="btn-secondary">
              <GitBranch size={15} className="text-accent-text" aria-hidden />
              <span>Dependency Graph</span>
            </button>

            <Link
              href="/progress"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-pill-bg px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink sm:text-sm"
            >
              <BarChart3 size={14} className="text-accent-text" aria-hidden />
              <span>Telemetry</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <SpotlightCard featured className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <ReadinessRing percent={percent} size={90} />
                <div>
                  <Badge
                    variant={percent === 100 ? "success" : "accent"}
                    size="sm"
                    icon={<Sparkles size={10} aria-hidden />}
                  >
                    {currentTier} · {tierYears}
                  </Badge>
                  <p className="mt-2 font-display text-lg font-semibold tracking-tight text-ink">
                    Live Readiness
                  </p>
                  <p className="font-mono text-xs text-muted tabular-nums">
                    {completedCount}/{totalDays} milestones · {hoursDone}/{totalHours}h
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-line bg-pill-bg px-2.5 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <Layers size={11} className="text-accent-text" aria-hidden />
                  Stages
                </span>
                <p className="mt-0.5 font-display text-sm font-semibold text-ink tabular-nums">
                  {phases.length} Tiers
                </p>
              </div>
              <div className="rounded-xl border border-line bg-pill-bg px-2.5 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <CheckCircle2 size={11} className="text-accent-text" aria-hidden />
                  Specs
                </span>
                <p className="mt-0.5 font-display text-sm font-semibold text-ink tabular-nums">
                  {totalDays} Builds
                </p>
              </div>
              <div className="rounded-xl border border-line bg-pill-bg px-2.5 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <Clock size={11} className="text-accent-text" aria-hidden />
                  Effort
                </span>
                <p className="mt-0.5 font-display text-sm font-semibold text-ink tabular-nums">
                  {totalHours}h Total
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-subtle uppercase">
                  10-Stage Signal Rail
                </span>
                <span className="font-mono text-[10px] text-accent-text">Click to open</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {phases.map((phase) => {
                  const stageDone = phase.days.filter((d) =>
                    activeCompleted.includes(d.day),
                  ).length;
                  const stageComplete = stageDone === phase.days.length;
                  const stageStarted = stageDone > 0 && !stageComplete;
                  const num = String(phase.order).padStart(2, "0");

                  return (
                    <Link
                      key={phase.slug}
                      href={`/phases/${phase.slug}`}
                      title={`Stage ${num}: ${phase.title} (${stageDone}/${phase.days.length})`}
                      className={cn(
                        "group flex items-center justify-center gap-1 rounded-lg border px-1.5 py-1.5 font-mono text-[11px] transition-all hover:-translate-y-0.5",
                        stageComplete
                          ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-500 dark:text-emerald-300"
                          : stageStarted
                            ? "border-sky-400/50 bg-accent-soft text-accent-text"
                            : "border-line bg-pill-bg text-muted hover:border-line-strong hover:text-ink",
                      )}
                    >
                      {stageComplete ? (
                        <Check size={11} className="shrink-0" aria-hidden />
                      ) : (
                        <span className="shrink-0 [&>svg]:size-3">
                          <PhaseGlyph name={phase.icon} aria-hidden />
                        </span>
                      )}
                      <span className="tabular-nums">{num}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </header>
  );
}
