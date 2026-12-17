"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, Clock, FolderGit2, GitCommitHorizontal, Signal } from "lucide-react";
import type { Phase } from "../types";
import { SpotlightCard } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import { cn } from "@/shared/lib/cn";

export function BentoPhaseCard({
  phase,
  wide,
  featured,
}: {
  phase: Phase;
  wide: boolean;
  featured: boolean;
}) {
  const { done, total, percent } = usePhaseProgress(phase);
  const complete = percent === 100;
  const num = String(phase.order).padStart(2, "0");
  const prereqLabel =
    phase.prerequisites.length > 0
      ? `Requires ${phase.prerequisites.length} ${phase.prerequisites.length === 1 ? "stage" : "stages"}`
      : "Entry point";

  return (
    <Link
      href={`/phases/${phase.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-2"
    >
      <SpotlightCard
        interactive
        featured={featured}
        className={cn(
          "flex h-full flex-col justify-between p-4 xs:p-5 lg:p-6 2xl:p-7",
          complete && "border-emerald-400/45 bg-emerald-500/[0.06]",
        )}
      >
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-70 transition-opacity group-hover:opacity-100",
            complete
              ? "bg-gradient-to-r from-emerald-400 via-cyan-400 to-transparent"
              : featured
                ? "bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent"
                : "bg-gradient-to-r from-sky-400/40 via-transparent to-transparent",
          )}
        />

        <span
          aria-hidden
          className="pointer-events-none absolute -right-2 -bottom-4 font-mono text-[4.5rem] leading-none font-bold tracking-tighter text-ink/[0.04] transition-all duration-500 select-none group-hover:scale-105 group-hover:text-sky-500/[0.12] xs:-bottom-5 xs:text-[5.5rem] lg:text-[6.5rem] 2xl:text-[7.5rem]"
        >
          {num}
        </span>

        {featured && (
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 size-52 rounded-full bg-sky-500/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <PhaseIcon icon={phase.icon} size="md" active={complete || featured} />
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] tracking-wider text-accent-text uppercase">
                  <span>Stage {num}</span>
                  <span className="text-subtle">·</span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <CalendarDays size={11} aria-hidden />
                    {phase.years}
                  </span>
                  <span className="hidden text-subtle sm:inline">·</span>
                  <span className="hidden items-center gap-1 text-subtle sm:inline-flex">
                    <Signal size={11} aria-hidden />
                    {phase.level}
                  </span>
                </div>
                <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {phase.title}
                </h3>
              </div>
            </div>

            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                complete
                  ? "border-emerald-400 bg-emerald-500 text-white shadow-[0_0_16px_rgba(16,185,129,0.55)]"
                  : "border-line bg-pill-bg text-muted group-hover:border-sky-400/50 group-hover:bg-accent-soft group-hover:text-accent-text",
              )}
            >
              {complete ? (
                <Check size={14} aria-label="Completed" />
              ) : (
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              )}
            </span>
          </div>

          <p className={cn("mt-3.5 text-sm leading-relaxed text-muted", wide && "max-w-lg")}>
            {phase.tagline}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {phase.skills.slice(0, wide ? 5 : 3).map((skill) => (
              <Badge key={skill} variant="neutral" size="sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-3 border-t border-line pt-4">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-pill-bg px-3 py-2 text-xs">
            <span className="flex min-w-0 items-center gap-2 text-subtle">
              <FolderGit2 size={13} className="shrink-0 text-accent-text" aria-hidden />
              <span className="truncate font-medium text-ink-soft">{phase.project.title}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-subtle">
              <Clock size={10} aria-hidden />
              {phase.totalHours}h
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ProgressBar value={percent} label={`${phase.title} progress`} />
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-subtle tabular-nums">
              <span className="hidden items-center gap-1 sm:inline-flex">
                <GitCommitHorizontal size={11} className="text-subtle" aria-hidden />
                {prereqLabel} ·
              </span>
              <span>
                {done}/{total}
              </span>
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
