"use client";

import { CheckCheck, CheckCircle2, Clock, FolderGit2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { ReadinessRing } from "@/shared/ui/readiness-ring";
import { launchPhaseConfetti } from "@/shared/lib/confetti";
import { usePhaseProgress } from "@/modules/progress/hooks";
import { useProgress } from "@/modules/progress/store";
import type { Phase } from "@/modules/roadmap/types";
import { PhaseBreadcrumb } from "./phase-breadcrumb";
import { PhasePrerequisites } from "./phase-prerequisites";

export function PhaseHero({ phase }: { phase: Phase }) {
  const { done, total, percent } = usePhaseProgress(phase);
  const setDaysComplete = useProgress((s) => s.setDaysComplete);
  const allComplete = done === total;
  const num = String(phase.order).padStart(2, "0");

  const onToggleAll = () => {
    const dayNumbers = phase.days.map((d) => d.day);
    if (allComplete) {
      setDaysComplete(dayNumbers, false);
      toast(`Cleared ${phase.title}`);
    } else {
      setDaysComplete(dayNumbers, true);
      toast.success(`Stage complete: ${phase.title}`);
      void launchPhaseConfetti();
    }
  };

  return (
    <header className="container-page pt-24 pb-8 xs:pt-28 sm:pt-32 sm:pb-10 md:pt-36 lg:pb-12">
      <PhaseBreadcrumb phase={phase} align="left" />

      <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <PhaseIcon icon={phase.icon} size="md" active />
            <Badge variant="accent" dot className="uppercase tracking-wider">
              Stage {num} · {phase.years} · {phase.level}
            </Badge>
          </div>

          <h1 className="t-hero text-metallic mt-5 text-balance">{phase.title}</h1>
          <p className="t-lead mt-3 max-w-2xl text-pretty text-ink-soft">{phase.tagline}</p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{phase.summary}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {phase.skills.map((skill) => (
              <Badge key={skill} variant="neutral" size="sm">
                {skill}
              </Badge>
            ))}
          </div>

          <div className="mt-5">
            <PhasePrerequisites slugs={phase.prerequisites} align="left" />
          </div>
        </div>

        <div className="lg:col-span-4">
          <SpotlightCard featured={allComplete} strong={!allComplete} className="p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <ReadinessRing percent={percent} size={86} />
              <div>
                <Badge variant={allComplete ? "success" : "accent"} size="sm">
                  {allComplete ? "Stage Complete" : "Stage Telemetry"}
                </Badge>
                <p className="mt-2 font-display text-lg font-semibold text-ink tabular-nums">
                  {done}/{total} milestones
                </p>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Clock size={12} className="text-accent-text" aria-hidden />
                  {phase.totalHours}h estimated effort
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4">
              <div className="rounded-xl border border-line bg-pill-bg px-3 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <CheckCircle2 size={11} className="text-accent-text" aria-hidden />
                  Outcomes
                </span>
                <p className="mt-0.5 font-display text-sm font-semibold text-ink">
                  {phase.outcomes.length} Core
                </p>
              </div>
              <div className="rounded-xl border border-line bg-pill-bg px-3 py-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle uppercase">
                  <FolderGit2 size={11} className="text-accent-text" aria-hidden />
                  Deliverables
                </span>
                <p className="mt-0.5 font-display text-sm font-semibold text-ink">
                  {phase.project.deliverables.length} Specs
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleAll}
              className={allComplete ? "btn-secondary mt-5 w-full" : "btn-primary mt-5 w-full"}
            >
              {allComplete ? (
                <>
                  <RotateCcw size={14} aria-hidden /> Clear stage
                </>
              ) : (
                <>
                  <CheckCheck size={15} aria-hidden /> Mark stage complete
                </>
              )}
            </button>
          </SpotlightCard>
        </div>
      </div>
    </header>
  );
}
