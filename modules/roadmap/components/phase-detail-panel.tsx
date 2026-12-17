"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FolderGit2, X } from "lucide-react";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import type { Phase } from "../types";
import { phases } from "../data";

interface PhaseDetailPanelProps {
  phase: Phase;
  onClose: () => void;
  onSelectPhase?: (slug: string) => void;
}

export function PhaseDetailPanel({ phase, onClose, onSelectPhase }: PhaseDetailPanelProps) {
  const { done, total, percent } = usePhaseProgress(phase);
  const prereqs = phase.prerequisites
    .map((slug) => phases.find((p) => p.slug === slug))
    .filter((p): p is Phase => Boolean(p));

  return (
    <aside
      aria-label={`${phase.title} details`}
      className="glass-strong absolute inset-x-2.5 bottom-2.5 z-10 max-h-[75%] overflow-y-auto rounded-2xl p-4 xs:inset-x-3 xs:bottom-3 xs:p-5 md:inset-x-auto md:top-4 md:right-4 md:bottom-4 md:max-h-none md:w-[360px] md:p-6 lg:w-[380px] animate-in fade-in-0 slide-in-from-bottom-6 md:slide-in-from-right-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close details"
        className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-full border border-line text-muted transition-colors hover:bg-pill-bg hover:text-ink"
      >
        <X size={15} />
      </button>

      <PhaseIcon icon={phase.icon} size="lg" active />
      <p className="mt-4 font-mono text-[11px] tracking-wider text-accent-text uppercase">
        Stage {String(phase.order).padStart(2, "0")} · {phase.years} · {phase.level}
      </p>
      <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">
        {phase.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{phase.summary}</p>

      <div className="mt-4 space-y-2 rounded-xl border border-line bg-pill-bg p-3">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={12} className="text-accent-text" aria-hidden />
            {total} milestones · {phase.totalHours}h
          </span>
          <span className="tabular-nums text-ink">
            {done}/{total} ({percent}%)
          </span>
        </div>
        <ProgressBar value={percent} label={`${phase.title} readiness`} />
      </div>

      {prereqs.length > 0 && (
        <div className="mt-4">
          <span className="font-mono text-[10px] tracking-wider text-subtle uppercase">
            Prerequisites
          </span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {prereqs.map((pre) =>
              onSelectPhase ? (
                <button
                  key={pre.slug}
                  type="button"
                  onClick={() => onSelectPhase(pre.slug)}
                  className="cursor-pointer rounded-full border border-line bg-pill-bg px-2.5 py-1 text-xs text-ink-soft transition-colors hover:border-sky-400/50 hover:text-accent-text"
                >
                  {String(pre.order).padStart(2, "0")} {pre.shortTitle}
                </button>
              ) : (
                <span
                  key={pre.slug}
                  className="rounded-full border border-line bg-pill-bg px-2.5 py-1 text-xs text-ink-soft"
                >
                  {pre.title}
                </span>
              ),
            )}
          </div>
        </div>
      )}

      <div className="mt-5 rounded-xl border border-line bg-pill-bg p-3.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-accent-text uppercase">
          <FolderGit2 size={12} aria-hidden />
          Field Mission
        </span>
        <p className="mt-1 font-display text-sm font-semibold text-ink">{phase.project.title}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">{phase.project.description}</p>
      </div>

      <h4 className="mt-5 mb-2.5 text-xs font-semibold tracking-wider text-ink-soft uppercase">
        Key outcomes
      </h4>
      <ul className="space-y-2 text-sm text-muted">
        {phase.outcomes.map((o) => (
          <li key={o} className="flex gap-2.5">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent-text" aria-hidden />
            <span>{o}</span>
          </li>
        ))}
      </ul>

      <Link href={`/phases/${phase.slug}`} className="btn-primary mt-6 w-full">
        Open stage <ArrowRight size={15} />
      </Link>
    </aside>
  );
}
