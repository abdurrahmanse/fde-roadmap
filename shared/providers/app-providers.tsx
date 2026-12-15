"use client";

import { useEffect } from "react";
import { Toaster } from "sonner";
import { useProgress } from "@/modules/progress/store";
import { useThemeStore } from "./theme-store";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore((s) => s.theme);
  const initTheme = useThemeStore((s) => s.init);

  useEffect(() => {
    initTheme();
    void useProgress.persist.rehydrate();
  }, [initTheme]);

  return (
    <>
      {children}
      <Toaster
        theme={theme}
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--surface)",
            border: "1px solid var(--line-strong)",
            color: "var(--ink)",
          },
        }}
      />
    </>
  );
}
