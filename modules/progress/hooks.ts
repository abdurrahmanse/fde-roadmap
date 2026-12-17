"use client";

import { useProgress } from "./store";
import { allDays, totalDays } from "@/modules/roadmap/data";
import { useMounted } from "@/shared/lib/use-mounted";
import type { Phase } from "@/modules/roadmap/types";

export function usePhaseProgress(phase: Phase) {
  const completed = useProgress((s) => s.completed);
  const done = phase.days.filter((d) => completed.includes(d.day)).length;
  return { done, total: phase.days.length, percent: Math.round((done / phase.days.length) * 100) };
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

  if (completedCount === 0) {
    return {
      href: "/phases/web-foundations",
      label: "Start Day 1",
      shortLabel: "Start Day 1",
      completedCount,
      percent,
      hoursDone,
      nextDay,
    };
  }

  if (nextDay) {
    return {
      href: `/phases/${nextDay.phaseSlug}#day-${nextDay.day}`,
      label: `Continue Day ${nextDay.day}`,
      shortLabel: `Day ${nextDay.day}`,
      completedCount,
      percent,
      hoursDone,
      nextDay,
    };
  }

  return {
    href: "/progress",
    label: `All ${totalDays} Days Complete`,
    shortLabel: "Completed",
    completedCount,
    percent,
    hoursDone,
    nextDay: undefined,
  };
}
