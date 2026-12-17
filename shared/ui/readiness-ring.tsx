"use client";

import { useId } from "react";
import { cn } from "@/shared/lib/cn";

export interface ReadinessRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

/** Accessible radial SVG readiness gauge using Carbon Studio Cobalt-Cyan or Emerald gradients. */
export function ReadinessRing({
  percent,
  size = 92,
  strokeWidth = 7,
  label = "Ready",
  className,
}: ReadinessRingProps) {
  const gradId = useId();
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const complete = clamped === 100;

  return (
    <div
      className={cn("relative inline-flex shrink-0 items-center justify-center", className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`FDE readiness ${clamped}%`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={complete ? "#10b981" : "#3b82f6"} />
            <stop offset="100%" stopColor={complete ? "#38bdf8" : "#06b6d4"} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--line)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-xl font-bold tracking-tight text-ink tabular-nums">
          {clamped}%
        </span>
        <span className="font-mono text-[9px] tracking-wider text-subtle uppercase">{label}</span>
      </div>
    </div>
  );
}
