"use client";

import Link from "next/link";
import { CheckCircle2, Clock, X, ArrowRight } from "lucide-react";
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
      className="glass-strong absolute inset-x-2.5 bottom-2.5 z-10 max-h-[75%] overflow-y-auto rounded-2xl p-4 xs:inset-x-3 xs:bottom-3 xs:p-5 md:inset-x-auto md:top-4 md:right-4 md:bottom-4 md:max-h-none md:w-[360px] md:p-6 lg:w-[380px] animate-in fade-in-0 slide-in-from-bottom-6 md:slide-in-from-right-6"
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
      <p className="mt-4 font-mono text-[11px] tracking-wider text-accent-text uppercase">
        Stage {String(phase.order).padStart(2, "0")} · {phase.years} · {phase.level}
      </p>
      <h3 className="mt-1 text-2xl font-semibold tracking-tight text-ink">{phase.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{phase.summary}</p>

      <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
        <Clock size={13} /> {phase.days.length} milestones · {phase.totalHours}h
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
