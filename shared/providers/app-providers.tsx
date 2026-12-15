"use client";

import { useEffect } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { Theme } from "@radix-ui/themes";
import { Toaster } from "sonner";
import { useSettings } from "./settings-store";
import { useProgress } from "@/modules/progress/store";
import { useMounted } from "@/shared/lib/use-mounted";

function RadixBridge({ children }: { children: React.ReactNode }) {
  const accent = useSettings((s) => s.accent);
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  useEffect(() => {
    void useSettings.persist.rehydrate();
    void useProgress.persist.rehydrate();
  }, []);

  return (
    <Theme
      accentColor={mounted ? accent : "indigo"}
      grayColor="slate"
      radius="large"
      scaling="100%"
      panelBackground="translucent"
      appearance={mounted && resolvedTheme === "light" ? "light" : "dark"}
      hasBackground={false}
      className="min-h-dvh"
    >
      {children}
      <Toaster
        theme={mounted && resolvedTheme === "light" ? "light" : "dark"}
        position="bottom-right"
        toastOptions={{ className: "glass-strong" }}
      />
    </Theme>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <RadixBridge>{children}</RadixBridge>
    </ThemeProvider>
  );
}
