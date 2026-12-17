"use client";

import { Tabs } from "radix-ui";
import { motion } from "framer-motion";
import {
  Bot,
  Briefcase,
  Clock,
  Crown,
  Database,
  GitBranch,
  Layers,
  LayoutGrid,
  Terminal,
} from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { journeyTracks, matchesTrack, type TrackFilter } from "../data/tracks";
import { phases } from "../data";

interface RoadmapToolbarProps {
  tier: TrackFilter;
  onTierChange: (tier: TrackFilter) => void;
}

function TrackIcon({ id }: { id: TrackFilter }) {
  switch (id) {
    case "all":
      return <LayoutGrid size={12} aria-hidden />;
    case "entry":
      return <Terminal size={12} aria-hidden />;
    case "mid":
      return <Database size={12} aria-hidden />;
    case "senior":
      return <Bot size={12} aria-hidden />;
    case "pro-max":
      return <Crown size={12} aria-hidden />;
  }
}

/** Unified command toolbar switching Explorer view mode and FDE career tier filter. */
export function RoadmapToolbar({ tier, onTierChange }: RoadmapToolbarProps) {
  const visible = phases.filter((p) => matchesTrack(p, tier));
  const totalStageHours = visible.reduce((sum, p) => sum + p.totalHours, 0);

  return (
    <div className="glass-strong mb-7 flex flex-col gap-3 rounded-2xl p-3 sm:mb-9 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
      <Tabs.List
        aria-label="Roadmap view mode"
        className="flex flex-wrap items-center gap-1 rounded-xl border border-line bg-pill-bg p-1"
      >
        <Tabs.Trigger
          value="bento"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)] sm:px-3.5 sm:text-sm"
        >
          <LayoutGrid size={14} aria-hidden />
          <span>Bento Grid</span>
        </Tabs.Trigger>
        <Tabs.Trigger
          value="graph"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)] sm:px-3.5 sm:text-sm"
        >
          <GitBranch size={14} aria-hidden />
          <span>Dependency Graph</span>
        </Tabs.Trigger>
        <Tabs.Trigger
          value="missions"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)] sm:px-3.5 sm:text-sm"
        >
          <Briefcase size={14} aria-hidden />
          <span>Field Missions</span>
        </Tabs.Trigger>
      </Tabs.List>

      <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
        <div
          role="group"
          aria-label="Filter blueprint by career tier"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-line bg-pill-bg p-1"
        >
          {journeyTracks.map((t) => {
            const active = tier === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => onTierChange(t.id)}
                className={cn(
                  "relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="roadmap-toolbar-tier"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-sky-400/45 bg-accent-soft"
                  />
                )}
                <span className={active ? "text-accent-text" : "text-subtle"}>
                  <TrackIcon id={t.id} />
                </span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-pill-bg px-3 py-1 font-mono text-[11px] text-muted tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Layers size={11} className="text-accent-text" aria-hidden />
            {visible.length} {visible.length === 1 ? "stage" : "stages"}
          </span>
          <span className="text-subtle">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={11} className="text-accent-text" aria-hidden />
            {totalStageHours}h
          </span>
        </div>
      </div>
    </div>
  );
}
