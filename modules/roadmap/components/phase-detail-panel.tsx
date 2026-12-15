"use client";

import Link from "next/link";
import { ArrowRight, Clock, X } from "lucide-react";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import type { Phase } from "../types";
import { phases } from "../data";

/** Light panel floating over the dark graph tile. */
export function PhaseDetailPanel({ phase, onClose }: { phase: Phase; onClose: () => void }) {
  const prereqs = phase.prerequisites.map((s) => phases.find((p) => p.slug === s)?.title).filter(Boolean);

  return (
    <aside
      aria-label={`${phase.title} details`}
      className="tile-light absolute top-4 right-4 bottom-4 z-10 w-[min(360px,calc(100%-2rem))] overflow-y-auto rounded-[18px] p-6 animate-in fade-in-0 slide-in-from-right-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close details"
        className="absolute top-4 right-4 grid size-8 place-items-center rounded-full bg-card"
      >
        <X size={16} />
      </button>
      <PhaseIcon icon={phase.icon} size="lg" />
      <p className="t-caption mt-4 text-fg-muted">
        Phase {String(phase.order).padStart(2, "0")} · {phase.level}
      </p>
      <h3 className="t-display-md mt-1">{phase.title}</h3>
      <p className="t-caption mt-2 text-fg-muted">{phase.summary}</p>

      <p className="t-caption mt-4 inline-flex items-center gap-1.5 text-fg-muted">
        <Clock size={14} /> {phase.days.length} days · {phase.totalHours}h
      </p>

      {prereqs.length > 0 && (
        <p className="t-caption mt-3">
          <span className="text-fg-muted">Requires: </span>
          {prereqs.join(", ")}
        </p>
      )}

      <h4 className="t-body-strong mt-6 mb-2">You will learn</h4>
      <ul className="t-caption space-y-1.5 text-fg-muted">
        {phase.outcomes.map((o) => (
          <li key={o} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-link" />
            {o}
          </li>
        ))}
      </ul>

      <Link href={`/phases/${phase.slug}`} className="btn-primary mt-6">
        Open phase <ArrowRight size={16} />
      </Link>
    </aside>
  );
}
