"use client";

import Link from "next/link";
import { ArrowRight, Clock, X } from "lucide-react";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import type { Phase } from "../types";
import { phases } from "../data";

export function PhaseDetailPanel({ phase, onClose }: { phase: Phase; onClose: () => void }) {
  const prereqs = phase.prerequisites
    .map((s) => phases.find((p) => p.slug === s)?.title)
    .filter(Boolean);

  return (
    <aside
      aria-label={`${phase.title} details`}
      className="glass-strong absolute inset-x-3 bottom-3 z-10 max-h-[72%] overflow-y-auto rounded-2xl p-5 sm:inset-x-auto sm:top-4 sm:right-4 sm:bottom-4 sm:max-h-none sm:w-[min(360px,calc(100%-2rem))] sm:p-6 animate-in fade-in-0 slide-in-from-bottom-6 sm:slide-in-from-right-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close details"
        className="absolute top-4 right-4 grid size-8 place-items-center rounded-full border border-line text-muted transition-colors hover:bg-pill-bg hover:text-ink"
      >
        <X size={15} />
      </button>
      <PhaseIcon icon={phase.icon} size="lg" active />
      <p className="mt-4 font-mono text-[11px] tracking-wider text-indigo-400 uppercase">
        Phase {String(phase.order).padStart(2, "0")} · {phase.level}
      </p>
      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-ink">{phase.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{phase.summary}</p>

      <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
        <Clock size={13} /> {phase.days.length} days · {phase.totalHours}h
      </p>

      {prereqs.length > 0 && (
        <p className="mt-3 text-xs text-muted">
          <span className="text-subtle">Requires: </span>
          {prereqs.join(", ")}
        </p>
      )}

      <h4 className="mt-6 mb-2.5 text-xs font-semibold tracking-wider text-ink-soft uppercase">
        Key outcomes
      </h4>
      <ul className="space-y-2 text-sm text-muted">
        {phase.outcomes.map((o) => (
          <li key={o} className="flex gap-2.5">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-indigo-400" />
            {o}
          </li>
        ))}
      </ul>

      <Link href={`/phases/${phase.slug}`} className="btn-primary mt-6 w-full">
        Open phase <ArrowRight size={15} />
      </Link>
    </aside>
  );
}
