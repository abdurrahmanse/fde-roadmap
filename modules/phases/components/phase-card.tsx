"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/shared/ui/card";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import type { Phase } from "@/modules/roadmap/types";

export function PhaseCard({ phase }: { phase: Phase }) {
  const { done, total, percent } = usePhaseProgress(phase);
  return (
    <Link href={`/phases/${phase.slug}`} className="group block h-full rounded-[18px]">
      <Card interactive className="flex h-full flex-col">
        <div className="flex items-start justify-between">
          <PhaseIcon icon={phase.icon} />
          <ArrowUpRight size={20} className="text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </div>
        <p className="t-caption mt-5 text-fg-muted">
          Phase {String(phase.order).padStart(2, "0")} · Days {phase.startDay}–{phase.endDay} · {phase.level}
        </p>
        <h3 className="t-tagline mt-1">{phase.title}</h3>
        <p className="t-caption mt-2 flex-1 text-fg-muted">{phase.tagline}</p>
        <div className="mt-5 flex items-center gap-3">
          <ProgressBar value={percent} label={`${phase.title} progress`} />
          <span className="t-fine text-fg-muted tabular-nums">
            {done}/{total}
          </span>
        </div>
      </Card>
    </Link>
  );
}
