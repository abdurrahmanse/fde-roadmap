"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ProgressState {
  /** Completed global day numbers. */
  completed: number[];
  toggleDay: (day: number) => void;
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
      reset: () => set({ completed: [] }),
    }),
    { name: "fde-progress", skipHydration: true },
  ),
);
