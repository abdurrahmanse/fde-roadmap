"use client";

import { ResponsiveContainer } from "recharts";
import { useMounted } from "@/shared/lib/use-mounted";
import { cn } from "@/shared/lib/cn";

interface ChartFrameProps {
  className?: string;
  label: string;
  children: React.ReactElement;
}

/** Client-only Recharts ResponsiveContainer wrapper preventing SSR width(-1)/height(-1) warnings. */
export function ChartFrame({ className, label, children }: ChartFrameProps) {
  const mounted = useMounted();

  return (
    <div className={cn("w-full min-w-0", className)} role="img" aria-label={label}>
      {mounted ? (
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          {children}
        </ResponsiveContainer>
      ) : (
        <div className="h-full w-full animate-pulse rounded-xl bg-pill-bg/50" />
      )}
    </div>
  );
}
