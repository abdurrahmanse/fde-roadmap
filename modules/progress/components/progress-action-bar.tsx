"use client";

import Link from "next/link";
import { ArrowRight, Copy, Flame } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";
import { totalDays } from "@/modules/roadmap/data";
import type { Day } from "@/modules/roadmap/types";
import { ResetProgressDialog } from "./reset-progress-dialog";

interface ProgressActionBarProps {
  nextDay?: Day;
  completedCount: number;
  onCopySummary: () => void;
  onReset: () => void;
}

export function ProgressActionBar({
  nextDay,
  completedCount,
  onCopySummary,
  onReset,
}: ProgressActionBarProps) {
  return (
    <SpotlightCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      {nextDay ? (
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-accent-text uppercase">
            <Flame size={12} aria-hidden /> Next milestone
          </p>
          <p className="mt-1 text-base font-medium text-ink">
            M{String(nextDay.day).padStart(2, "0")} · {nextDay.title}
          </p>
        </div>
      ) : (
        <p className="text-base font-medium text-ink">
          All {totalDays} milestones complete. Pro Max FDE unlocked.
        </p>
      )}

      <div className="flex w-full flex-col gap-2.5 xs:w-auto xs:flex-row xs:flex-wrap xs:gap-3">
        {nextDay && (
          <Link
            href={`/phases/${nextDay.phaseSlug}#day-${nextDay.day}`}
            className="btn-primary w-full xs:w-auto"
          >
            Continue <ArrowRight size={15} />
          </Link>
        )}
        <button
          type="button"
          className="btn-secondary w-full xs:w-auto"
          onClick={onCopySummary}
        >
          <Copy size={14} aria-hidden /> Copy summary
        </button>
        <ResetProgressDialog completedCount={completedCount} onConfirm={onReset} />
      </div>
    </SpotlightCard>
  );
}
