"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { totalDays } from "@/modules/roadmap/data";

interface ProgressState {
  /** Completed global milestone numbers (1..totalDays). */
  completed: number[];
  toggleDay: (day: number) => void;
  setDaysComplete: (days: number[], complete: boolean) => void;
  importDays: (days: number[]) => void;
  reset: () => void;
}

function sanitizeDays(days: number[]): number[] {
  const valid = days.filter((d) => Number.isInteger(d) && d >= 1 && d <= totalDays);
  return Array.from(new Set(valid)).sort((a, b) => a - b);
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      completed: [],
      toggleDay: (day) =>
        set((s) => ({
          completed: s.completed.includes(day)
            ? s.completed.filter((d) => d !== day)
            : [...s.completed, day].sort((a, b) => a - b),
        })),
      setDaysComplete: (days, complete) =>
        set((s) => {
          if (complete) {
            return { completed: sanitizeDays([...s.completed, ...days]) };
          }
          const removeSet = new Set(days);
          return { completed: s.completed.filter((d) => !removeSet.has(d)) };
        }),
      importDays: (days) => set({ completed: sanitizeDays(days) }),
      reset: () => set({ completed: [] }),
    }),
    { name: "fde-progress", skipHydration: true },
  ),
);
