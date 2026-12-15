"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export const accentOptions = ["indigo", "violet", "cyan", "teal", "crimson", "amber", "grass", "pink"] as const;
export type Accent = (typeof accentOptions)[number];

interface SettingsState {
  accent: Accent;
  setAccent: (accent: Accent) => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      accent: "indigo",
      setAccent: (accent) => set({ accent }),
    }),
    { name: "fde-settings", skipHydration: true },
  ),
);
