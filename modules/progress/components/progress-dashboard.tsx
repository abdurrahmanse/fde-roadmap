"use client";

import { toast } from "sonner";
import { useNextStep } from "../hooks";
import { useProgress } from "../store";
import { buildPhaseChartData, formatProgressSummary } from "../data/summary";
import { ProgressStatsGrid } from "./progress-stats-grid";
import { PhaseBarChart } from "./phase-bar-chart";
import { SkillRadarCard } from "./skill-radar-card";
import { ProgressActionBar } from "./progress-action-bar";

export function ProgressDashboard() {
  const completed = useProgress((s) => s.completed);
  const reset = useProgress((s) => s.reset);
  const { percent, completedCount, hoursDone, nextDay, currentTier, tierYears } = useNextStep();
  const chartData = buildPhaseChartData(completed);

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(
        formatProgressSummary(completed, percent, hoursDone, currentTier),
      );
      toast.success("Readiness summary copied");
    } catch {
      toast.error("Unable to copy to clipboard");
    }
  };

  return (
    <div className="space-y-5">
      <ProgressStatsGrid
        percent={percent}
        completedCount={completedCount}
        hoursDone={hoursDone}
        currentTier={currentTier}
        tierYears={tierYears}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <PhaseBarChart data={chartData} />
        <SkillRadarCard />
      </div>

      <ProgressActionBar
        nextDay={nextDay}
        completedCount={completedCount}
        onCopySummary={copySummary}
        onReset={() => {
          reset();
          toast("Progress reset");
        }}
      />
    </div>
  );
}
