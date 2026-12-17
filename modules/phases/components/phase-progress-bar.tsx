"use client";

import { CheckCheck, Gauge, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { SpotlightCard } from "@/shared/ui/card";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import { useProgress } from "@/modules/progress/store";
import { launchPhaseConfetti } from "@/shared/lib/confetti";
import type { Phase } from "@/modules/roadmap/types";

export function PhaseProgressBar({ phase }: { phase: Phase }) {
  const { done, total, percent } = usePhaseProgress(phase);
  const setDaysComplete = useProgress((s) => s.setDaysComplete);
  const allComplete = done === total;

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
    <SpotlightCard className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Gauge size={13} className="text-accent-text" aria-hidden />
            Stage progress
          </span>
          <span className="text-ink tabular-nums">
            {done}/{total} milestones ({percent}%)
          </span>
        </div>
        <ProgressBar value={percent} label={`${phase.title} progress`} />
      </div>
      <button
        type="button"
        onClick={onToggleAll}
        className="btn-secondary w-full shrink-0 !px-4 !py-2 !text-xs sm:w-auto"
      >
        {allComplete ? (
          <>
            <RotateCcw size={13} aria-hidden /> Clear stage
          </>
        ) : (
          <>
            <CheckCheck size={14} aria-hidden /> Mark all complete
          </>
        )}
      </button>
    </SpotlightCard>
  );
}
