"use client";

import { motion } from "framer-motion";
import { Bot, Crown, Database, LayoutGrid, Terminal } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { journeyTracks, type TrackFilter } from "../data/tracks";

interface TrackFilterBarProps {
  value: TrackFilter;
  onChange: (track: TrackFilter) => void;
}

function TrackIcon({ id }: { id: TrackFilter }) {
  switch (id) {
    case "all":
      return <LayoutGrid size={13} aria-hidden />;
    case "entry":
      return <Terminal size={13} aria-hidden />;
    case "mid":
      return <Database size={13} aria-hidden />;
    case "senior":
      return <Bot size={13} aria-hidden />;
    case "pro-max":
      return <Crown size={13} aria-hidden />;
  }
}

export function TrackFilterBar({ value, onChange }: TrackFilterBarProps) {
  return (
    <div className="mb-8 flex justify-center sm:mb-10">
      <div
        role="tablist"
        aria-label="Filter journey by career tier"
        className="glass flex flex-wrap justify-center gap-1 rounded-2xl p-1.5 sm:inline-flex sm:rounded-full"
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
                "relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm",
                active ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {active && (
                <motion.span
                  layoutId="journey-track-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full border border-sky-400/40 bg-accent-soft"
                />
              )}
              <span className={active ? "text-accent-text" : "text-subtle"}>
                <TrackIcon id={t.id} />
              </span>
              <span>{t.label}</span>
              <span className="hidden font-mono text-[10px] text-subtle sm:inline">
                {t.range}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
