"use client";

import { toast } from "sonner";
import { SectionDivider } from "@/shared/ui/divider";
import { useMounted } from "@/shared/lib/use-mounted";
import { phases } from "@/modules/roadmap/data";
import { buildPhaseChartData, formatProgressSummary } from "../data/summary";
import { useNextStep } from "../hooks";
import { useProgress } from "../store";
import { PhaseBarChart } from "./phase-bar-chart";
import { ProgressActionBar } from "./progress-action-bar";
import { ProgressHero } from "./progress-hero";
import { SkillRadarCard } from "./skill-radar-card";
import { StageMasteryGrid } from "./stage-mastery-grid";
import { TierMasteryGrid } from "./tier-mastery-grid";

function extractMilestoneArray(raw: unknown): number[] | null {
  if (Array.isArray(raw) && raw.every((x) => typeof x === "number")) {
    return raw;
  }
  if (
    raw &&
    typeof raw === "object" &&
    "completed" in raw &&
    Array.isArray((raw as { completed: unknown }).completed)
  ) {
    const arr = (raw as { completed: unknown[] }).completed;
    if (arr.every((x) => typeof x === "number")) return arr;
  }
  return null;
}

export function ProgressDashboard() {
  const completed = useProgress((s) => s.completed);
  const importDays = useProgress((s) => s.importDays);
  const reset = useProgress((s) => s.reset);
  const mounted = useMounted();
  const activeCompleted = mounted ? completed : [];

  const { href, label, percent, completedCount, hoursDone, nextDay, currentTier, tierYears } =
    useNextStep();
  const chartData = buildPhaseChartData(activeCompleted);
  const stagesComplete = phases.filter((p) =>
    p.days.every((d) => activeCompleted.includes(d.day)),
  ).length;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(
        formatProgressSummary(activeCompleted, percent, hoursDone, currentTier),
      );
      toast.success("Readiness summary copied");
    } catch {
      toast.error("Unable to copy to clipboard");
    }
  };

  const exportJson = () => {
    const payload = JSON.stringify(
      {
        version: 1,
        tier: currentTier,
        exportedAt: new Date().toISOString(),
        completed: activeCompleted,
      },
      null,
      2,
    );
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "fde-readiness-backup.json";
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("Exported progress backup");
  };

  const handleImportJson = (raw: unknown) => {
    const parsed = extractMilestoneArray(raw);
    if (!parsed) {
      toast.error("Invalid backup file — expected a milestone JSON array");
      return;
    }
    importDays(parsed);
    toast.success("Progress backup restored");
  };

  return (
    <>
      <ProgressHero
        percent={percent}
        completedCount={completedCount}
        hoursDone={hoursDone}
        currentTier={currentTier}
        tierYears={tierYears}
        stagesComplete={stagesComplete}
        nextHref={href}
        nextLabel={label}
      />

      <SectionDivider />
      <TierMasteryGrid completed={activeCompleted} />

      <SectionDivider />
      <section className="container-page py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <PhaseBarChart data={chartData} />
          <SkillRadarCard />
        </div>
      </section>

      <SectionDivider />
      <StageMasteryGrid completed={activeCompleted} />

      <section className="container-page pt-2 pb-16 sm:pb-20">
        <ProgressActionBar
          nextDay={nextDay}
          completedCount={completedCount}
          onCopySummary={copySummary}
          onExportJson={exportJson}
          onImportJson={handleImportJson}
          onReset={() => {
            reset();
            toast("Progress reset");
          }}
        />
      </section>
    </>
  );
}
