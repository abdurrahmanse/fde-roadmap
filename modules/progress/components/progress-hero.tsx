"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  Layers,
} from "lucide-react";
import NumberFlow from "@number-flow/react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { ReadinessRing } from "@/shared/ui/readiness-ring";
import { Reveal } from "@/shared/ui/reveal";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";
import type { Level } from "@/modules/roadmap/types";

interface ProgressHeroProps {
  percent: number;
  completedCount: number;
  hoursDone: number;
  currentTier: Level;
  tierYears: string;
  stagesComplete: number;
  nextHref: string;
  nextLabel: string;
}

export function ProgressHero({
  percent,
  completedCount,
  hoursDone,
  currentTier,
  tierYears,
  stagesComplete,
  nextHref,
  nextLabel,
}: ProgressHeroProps) {
  return (
    <header className="container-page pt-24 pb-8 xs:pt-28 sm:pt-32 sm:pb-10 md:pt-36 lg:pb-12">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <Badge
            variant="accent"
            dot
            icon={<BarChart3 size={12} aria-hidden />}
            className="mb-5 uppercase tracking-wider"
          >
            Readiness Telemetry
          </Badge>

          <h1 className="t-hero max-w-2xl text-balance">
            <span className="text-metallic">Your FDE </span>
            <span className="text-electric">Readiness Telemetry.</span>
          </h1>

          <p className="t-lead mt-4 max-w-xl text-pretty text-muted sm:mt-5">
            Local-only progress tracking across all 10 stages, 60 milestones, and 0–7 years.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={nextHref} className="btn-primary">
              <span>{nextLabel}</span>
              <ArrowRight size={15} aria-hidden />
            </Link>
            <Link href="/roadmap" className="btn-secondary">
              <Compass size={15} className="text-accent-text" aria-hidden />
              <span>Open Blueprint</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-5">
          <SpotlightCard featured={percent === 100} strong={percent < 100} className="p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <ReadinessRing percent={percent} size={96} />
              <div className="min-w-0">
                <Badge
                  variant={percent === 100 ? "success" : "accent"}
                  size="sm"
                  icon={<Crown size={10} aria-hidden />}
                >
                  {currentTier} · {tierYears}
                </Badge>
                <p className="mt-2 font-display text-lg font-semibold tracking-tight text-ink">
                  {percent === 100 ? "Pro Max Certified" : "Active Progression"}
                </p>
                <p className="font-mono text-xs text-muted tabular-nums">
                  {completedCount}/{totalDays} milestones · {hoursDone}/{totalHours}h logged
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
              <div className="rounded-xl border border-line bg-pill-bg px-2.5 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <CheckCircle2 size={11} className="text-accent-text" aria-hidden />
                  Done
                </span>
                <p className="mt-0.5 font-display text-base font-semibold text-ink tabular-nums">
                  <NumberFlow value={completedCount} />
                  <span className="text-xs font-normal text-subtle">/{totalDays}</span>
                </p>
              </div>
              <div className="rounded-xl border border-line bg-pill-bg px-2.5 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <Clock size={11} className="text-accent-text" aria-hidden />
                  Hours
                </span>
                <p className="mt-0.5 font-display text-base font-semibold text-ink tabular-nums">
                  <NumberFlow value={hoursDone} suffix="h" />
                </p>
              </div>
              <div className="rounded-xl border border-line bg-pill-bg px-2.5 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <Layers size={11} className="text-accent-text" aria-hidden />
                  Stages
                </span>
                <p className="mt-0.5 font-display text-base font-semibold text-ink tabular-nums">
                  <NumberFlow value={stagesComplete} />
                  <span className="text-xs font-normal text-subtle">/{phases.length}</span>
                </p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </header>
  );
}
