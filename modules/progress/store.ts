"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ProgressState {
  /** Completed global day numbers. */
  completed: number[];
  toggleDay: (day: number) => void;
  setDaysComplete: (days: number[], complete: boolean) => void;
  reset: () => void;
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
            const merged = new Set([...s.completed, ...days]);
            return { completed: Array.from(merged).sort((a, b) => a - b) };
          }
          const removeSet = new Set(days);
          return { completed: s.completed.filter((d) => !removeSet.has(d)) };
        }),
      reset: () => set({ completed: [] }),
    }),
    { name: "fde-progress", skipHydration: true },
  ),
);
