"use client";

import { useProgress } from "./store";
import { allDays, totalDays } from "@/modules/roadmap/data";
import { useMounted } from "@/shared/lib/use-mounted";
import type { Level, Phase } from "@/modules/roadmap/types";

export function usePhaseProgress(phase: Phase) {
  const completed = useProgress((s) => s.completed);
  const mounted = useMounted();
  const activeCompleted = mounted ? completed : [];
  const done = phase.days.filter((d) => activeCompleted.includes(d.day)).length;
  return { done, total: phase.days.length, percent: Math.round((done / phase.days.length) * 100) };
}

function getTierForPercent(percent: number): { currentTier: Level; tierYears: string } {
  if (percent >= 80) return { currentTier: "Pro Max", tierYears: "Yr 5–7+" };
  if (percent >= 50) return { currentTier: "Senior", tierYears: "Yr 3–5" };
  if (percent >= 20) return { currentTier: "Mid", tierYears: "Yr 1–3" };
  return { currentTier: "Entry", tierYears: "Yr 0–1" };
}

export function useNextStep() {
  const completed = useProgress((s) => s.completed);
  const mounted = useMounted();

  const activeCompleted = mounted ? completed : [];
  const completedCount = activeCompleted.length;
  const percent = Math.round((completedCount / totalDays) * 100);
  const hoursDone = allDays
    .filter((d) => activeCompleted.includes(d.day))
    .reduce((sum, d) => sum + d.hours, 0);
  const nextDay = allDays.find((d) => !activeCompleted.includes(d.day));
  const { currentTier, tierYears } = getTierForPercent(percent);

  if (completedCount === 0) {
    return {
      href: "/phases/engineering-core",
      label: "Start Milestone 1",
      shortLabel: "Start #1",
      completedCount,
      percent,
      hoursDone,
      nextDay,
      currentTier,
      tierYears,
    };
  }

  if (nextDay) {
    return {
      href: `/phases/${nextDay.phaseSlug}#day-${nextDay.day}`,
      label: `Continue #${nextDay.day}`,
      shortLabel: `#${nextDay.day}`,
      completedCount,
      percent,
      hoursDone,
      nextDay,
      currentTier,
      tierYears,
    };
  }

  return {
    href: "/progress",
    label: "Pro Max FDE Complete",
    shortLabel: "Pro Max",
    completedCount,
    percent,
    hoursDone,
    nextDay: undefined,
    currentTier,
    tierYears,
  };
}
