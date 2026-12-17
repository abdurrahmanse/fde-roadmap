"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { phases } from "../data";
import type { Phase } from "../types";
import { SpotlightCard } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import { cn } from "@/shared/lib/cn";

type TrackFilter = "all" | "foundations" | "engineering" | "field";

const tracks: { id: TrackFilter; label: string; range: string }[] = [
  { id: "all", label: "All Phases", range: "01–10" },
  { id: "foundations", label: "Foundations", range: "01–03" },
  { id: "engineering", label: "Engineering", range: "04–08" },
  { id: "field", label: "Production & FDE", range: "09–10" },
];

/** Balanced 12-column asymmetric Bento spans when viewing all 10 phases. */
const allSpanClass: Record<number, string> = {
  1: "lg:col-span-7",
  2: "lg:col-span-5",
  3: "lg:col-span-4",
  4: "lg:col-span-4",
  5: "lg:col-span-4",
  6: "lg:col-span-5",
  7: "lg:col-span-7",
  8: "lg:col-span-4",
  9: "lg:col-span-4",
  10: "lg:col-span-4",
};

function matchesTrack(phase: Phase, track: TrackFilter) {
  if (track === "all") return true;
  if (track === "foundations") return phase.order <= 3;
  if (track === "engineering") return phase.order >= 4 && phase.order <= 8;
  return phase.order >= 9;
}

function BentoPhaseCard({
  phase,
  wide,
  featured,
}: {
  phase: Phase;
  wide: boolean;
  featured: boolean;
}) {
  const { done, total, percent } = usePhaseProgress(phase);
  const complete = percent === 100;
  const num = String(phase.order).padStart(2, "0");

  return (
    <Link
      href={`/phases/${phase.slug}`}
      className="group block h-full rounded-2xl focus-visible:outline-2"
    >
      <SpotlightCard
        interactive
        featured={featured}
        className={cn(
          "flex h-full flex-col justify-between p-4 xs:p-5 lg:p-6 2xl:p-7",
          complete && "border-indigo-400/50 bg-accent-soft",
        )}
      >
        {/* Oversized architectural watermark number */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-2 -bottom-4 font-mono text-[4.5rem] leading-none font-bold tracking-tighter text-ink/[0.04] transition-all duration-500 select-none group-hover:scale-105 group-hover:text-indigo-500/[0.11] xs:-bottom-5 xs:text-[5.5rem] lg:text-[6.5rem] 2xl:text-[7.5rem]"
        >
          {num}
        </span>

        {/* Ambient electric corner aura on featured/final card */}
        {featured && (
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 size-52 rounded-full bg-indigo-500/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <PhaseIcon icon={phase.icon} size="md" active={complete || featured} />
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] tracking-wider text-accent-text uppercase">
                  <span>Phase {num}</span>
                  <span className="text-subtle">·</span>
                  <span className="text-muted">
                    Days {phase.startDay}–{phase.endDay}
                  </span>
                  <span className="hidden text-subtle sm:inline">·</span>
                  <span className="hidden text-subtle sm:inline">{phase.level}</span>
                </div>
                <h3 className="mt-0.5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                  {phase.title}
                </h3>
              </div>
            </div>

            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                complete
                  ? "border-indigo-400 bg-indigo-500 text-white shadow-[0_0_16px_rgba(99,102,241,0.55)]"
                  : "border-line bg-pill-bg text-muted group-hover:border-indigo-400/50 group-hover:bg-accent-soft group-hover:text-accent-text",
              )}
            >
              {complete ? (
                <Check size={14} aria-label="Completed" />
              ) : (
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              )}
            </span>
          </div>

          <p className={cn("mt-4 text-sm leading-relaxed text-muted", wide && "max-w-lg")}>
            {wide ? phase.summary : phase.tagline}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {phase.skills.slice(0, wide ? 5 : 3).map((skill) => (
              <Badge key={skill} variant="neutral" size="sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-3 pt-2">
          <div className="flex items-center gap-1.5 text-xs text-subtle">
            <Sparkles size={12} className="shrink-0 text-accent-text" aria-hidden />
            <span className="truncate">
              Build: <span className="font-medium text-ink-soft">{phase.project.title}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <ProgressBar value={percent} label={`${phase.title} progress`} />
            <span className="font-mono text-[11px] text-subtle tabular-nums">
              {done}/{total}
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}

/** Modern asymmetric Bento showcase with interactive track filtering. */
export function JourneyBento({ className }: { className?: string }) {
  const [track, setTrack] = useState<TrackFilter>("all");
  const visible = phases.filter((p) => matchesTrack(p, track));

  return (
    <div className={className}>
      {/* Interactive Stage Filter Pills */}
      <div className="mb-8 flex justify-center sm:mb-10">
        <div
          role="tablist"
          aria-label="Filter journey by track"
          className="glass grid w-full grid-cols-2 gap-1 rounded-2xl p-1.5 xs:inline-flex xs:w-auto xs:flex-wrap xs:justify-center sm:rounded-full"
        >
          {tracks.map((t) => {
            const active = track === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTrack(t.id)}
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

      {/* Asymmetric 12-Column Creative Bento Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12 lg:gap-5 2xl:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((phase) => {
            const span =
              track === "all"
                ? (allSpanClass[phase.order] ?? "lg:col-span-4")
                : visible.length === 2
                  ? "lg:col-span-6"
                  : visible.length === 3
                    ? "lg:col-span-4"
                    : phase.order === 4 || phase.order === 5
                      ? "lg:col-span-6"
                      : "lg:col-span-4";
            const wide = span === "lg:col-span-7" || span === "lg:col-span-6";
            const featured = phase.order === 1 || phase.order === 10;
            const tabletSpan = track === "all" && featured ? "md:col-span-2" : "";

            return (
              <motion.div
                key={phase.slug}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={cn(tabletSpan, span)}
              >
                <BentoPhaseCard phase={phase} wide={wide} featured={featured} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
