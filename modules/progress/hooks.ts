"use client";

import { useProgress } from "./store";
import type { Phase } from "@/modules/roadmap/types";

export function usePhaseProgress(phase: Phase) {
  const completed = useProgress((s) => s.completed);
  const done = phase.days.filter((d) => completed.includes(d.day)).length;
  return { done, total: phase.days.length, percent: Math.round((done / phase.days.length) * 100) };
}
