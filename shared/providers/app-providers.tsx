"use client";

import { useEffect } from "react";
import { Toaster } from "sonner";
import { useProgress } from "@/modules/progress/store";

export function AppProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useProgress.persist.rehydrate();
  }, []);

  return (
    <>
      {children}
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "rgba(14, 14, 24, 0.9)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            color: "#f5f5fa",
            backdropFilter: "blur(20px)",
          },
        }}
      />
    </>
  );
}
