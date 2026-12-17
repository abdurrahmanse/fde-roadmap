"use client";

import { motion } from "framer-motion";
import { cn } from "@/shared/lib/cn";
import { journeyTracks, type TrackFilter } from "../data/tracks";

interface TrackFilterBarProps {
  value: TrackFilter;
  onChange: (track: TrackFilter) => void;
}

export function TrackFilterBar({ value, onChange }: TrackFilterBarProps) {
  return (
    <div className="mb-8 flex justify-center sm:mb-10">
      <div
        role="tablist"
        aria-label="Filter journey by track"
        className="glass grid w-full grid-cols-2 gap-1 rounded-2xl p-1.5 xs:inline-flex xs:w-auto xs:flex-wrap xs:justify-center sm:rounded-full"
      >
        {journeyTracks.map((t) => {
          const active = value === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(t.id)}
              className={cn(
                "relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm",
                active ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {active && (
                <motion.span
                  layoutId="journey-track-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full border border-indigo-400/40 bg-accent-soft"
                />
              )}
              <span>{t.label}</span>
              <span className="ml-1.5 hidden font-mono text-[10px] text-subtle sm:inline">
                {t.range}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
