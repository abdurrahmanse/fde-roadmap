import { phases, totalDays, totalHours } from "@/modules/roadmap/data";

export interface PhaseChartDatum {
  name: string;
  title: string;
  percent: number;
}

export function buildPhaseChartData(completed: number[]): PhaseChartDatum[] {
  return phases.map((p) => ({
    name: String(p.order).padStart(2, "0"),
    title: p.title,
    percent: Math.round(
      (p.days.filter((d) => completed.includes(d.day)).length / p.days.length) * 100,
    ),
  }));
}

export function formatProgressSummary(
  completed: number[],
  percent: number,
  hoursDone: number,
  tier: string,
): string {
  const completedStages = phases.filter((p) =>
    p.days.every((d) => completed.includes(d.day)),
  ).length;
  return `FDE Readiness (${tier}): ${percent}% (${completed.length}/${totalDays} milestones · ${hoursDone}/${totalHours}h · ${completedStages}/${phases.length} stages complete)`;
}
