"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Download, Flame, Upload } from "lucide-react";
import { SpotlightCard } from "@/shared/ui/card";
import { totalDays } from "@/modules/roadmap/data";
import type { Day } from "@/modules/roadmap/types";
import { ResetProgressDialog } from "./reset-progress-dialog";

interface ProgressActionBarProps {
  nextDay?: Day;
  completedCount: number;
  onCopySummary: () => void;
  onExportJson: () => void;
  onImportJson: (raw: unknown) => void;
  onReset: () => void;
}

export function ProgressActionBar({
  nextDay,
  completedCount,
  onCopySummary,
  onExportJson,
  onImportJson,
  onReset,
}: ProgressActionBarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      onImportJson(JSON.parse(text));
    } catch {
      onImportJson(null);
    }
  };

  return (
    <SpotlightCard className="flex flex-col items-start justify-between gap-4 p-4 sm:p-6 lg:flex-row lg:items-center">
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

      <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto lg:justify-end">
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
        <button
          type="button"
          className="btn-secondary w-full xs:w-auto"
          onClick={onExportJson}
        >
          <Download size={14} aria-hidden /> Export JSON
        </button>
        <button
          type="button"
          className="btn-secondary w-full xs:w-auto"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={14} aria-hidden /> Import JSON
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          aria-label="Import FDE progress JSON backup"
          onChange={handleFileChange}
          className="hidden"
        />
        <ResetProgressDialog completedCount={completedCount} onConfirm={onReset} />
      </div>
    </SpotlightCard>
  );
}
