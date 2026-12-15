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
      <Toaster position="bottom-center" />
    </>
  );
}
