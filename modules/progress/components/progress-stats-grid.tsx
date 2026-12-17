"use client";

import NumberFlow from "@number-flow/react";
import { CheckCircle2, Clock, Trophy } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";
import { ProgressBar } from "./progress-bar";
import { totalDays, totalHours } from "@/modules/roadmap/data";

interface ProgressStatsGridProps {
  percent: number;
  completedCount: number;
  hoursDone: number;
}

export function ProgressStatsGrid({
  percent,
  completedCount,
  hoursDone,
}: ProgressStatsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 xs:grid-cols-2 md:grid-cols-3">
      <SpotlightCard interactive featured={percent === 100}>
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs tracking-wider text-accent-text uppercase">Overall</p>
          <span className="grid size-8 place-items-center rounded-lg border border-sky-400/30 bg-accent-soft text-accent-text">
            <Trophy size={15} aria-hidden />
          </span>
        </div>
        <p className="t-hero text-metallic mt-2 tabular-nums">
          <NumberFlow value={percent} suffix="%" />
        </p>
        <ProgressBar value={percent} className="mt-5" label="Overall progress" />
      </SpotlightCard>

      <SpotlightCard interactive>
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs tracking-wider text-accent-text uppercase">
            Days completed
          </p>
          <span className="grid size-8 place-items-center rounded-lg border border-line bg-pill-bg text-accent-text">
            <CheckCircle2 size={15} aria-hidden />
          </span>
        </div>
        <p className="t-hero text-metallic mt-2 tabular-nums">
          <NumberFlow value={completedCount} />
          <span className="text-2xl font-normal text-subtle"> / {totalDays}</span>
        </p>
        <p className="mt-4 text-sm text-muted">
          {completedCount === 0
            ? "Check off Day 1 to light up your path."
            : `${totalDays - completedCount} days remaining.`}
        </p>
      </SpotlightCard>

      <SpotlightCard interactive className="xs:col-span-2 md:col-span-1">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs tracking-wider text-accent-text uppercase">
            Hours practiced
          </p>
          <span className="grid size-8 place-items-center rounded-lg border border-line bg-pill-bg text-accent-text">
            <Clock size={15} aria-hidden />
          </span>
        </div>
        <p className="t-hero text-metallic mt-2 tabular-nums">
          <NumberFlow value={hoursDone} suffix="h" />
          <span className="text-2xl font-normal text-subtle"> / {totalHours}h</span>
        </p>
        <p className="mt-4 text-sm text-muted">
          {hoursDone === 0
            ? "Each day takes 2–4 focused hours."
            : `${totalHours - hoursDone}h remaining across the path.`}
        </p>
      </SpotlightCard>
    </div>
  );
}
