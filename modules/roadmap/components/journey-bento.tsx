"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { phases } from "../data";
import { getBentoLayout, matchesTrack, type TrackFilter } from "../data/tracks";
import { cn } from "@/shared/lib/cn";
import { BentoPhaseCard } from "./bento-phase-card";
import { TrackFilterBar } from "./track-filter-bar";

interface JourneyBentoProps {
  className?: string;
  track?: TrackFilter;
  onTrackChange?: (track: TrackFilter) => void;
  hideFilterBar?: boolean;
}

/** Modern asymmetric Bento showcase with interactive or controlled career tier filtering. */
export function JourneyBento({
  className,
  track: controlledTrack,
  onTrackChange,
  hideFilterBar = false,
}: JourneyBentoProps) {
  const [localTrack, setLocalTrack] = useState<TrackFilter>("all");
  const track = controlledTrack ?? localTrack;
  const handleTrackChange = onTrackChange ?? setLocalTrack;
  const visible = phases.filter((p) => matchesTrack(p, track));

  return (
    <div className={className}>
      {!hideFilterBar && <TrackFilterBar value={track} onChange={handleTrackChange} />}

      <motion.div
        layout
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-12 lg:gap-5 2xl:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((phase) => {
            const { span, tabletSpan, wide, featured } = getBentoLayout(
              phase,
              track,
              visible.length,
            );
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
