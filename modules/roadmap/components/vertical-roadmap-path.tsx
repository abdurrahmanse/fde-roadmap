"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { phases } from "../data";
import type { Phase } from "../types";
import { SpotlightCard } from "@/shared/ui/card";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import { cn } from "@/shared/lib/cn";

function PhaseMilestone({ phase, index }: { phase: Phase; index: number }) {
  const reduce = useReducedMotion();
  const { done, total, percent } = usePhaseProgress(phase);
  const complete = percent === 100;
  const isLeft = index % 2 === 0;

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid grid-cols-[36px_1fr] items-start gap-3.5 xs:grid-cols-[44px_1fr] xs:gap-5 md:grid-cols-[1fr_72px_1fr] md:gap-0 lg:grid-cols-[1fr_88px_1fr]"
    >
      {/* Left column (desktop even phases) */}
      <div className={cn("hidden md:block", isLeft ? "pr-8" : "order-3 pl-8")}>
        <PhaseMilestoneCard phase={phase} done={done} total={total} percent={percent} complete={complete} />
      </div>

      {/* Center spine node */}
      <div className="relative z-10 flex justify-center pt-4 xs:pt-5 md:order-2">
        <div
          className={cn(
            "relative grid size-9 place-items-center rounded-full border font-mono text-[11px] font-semibold transition-all duration-500 xs:size-10 xs:text-xs",
            complete
              ? "border-indigo-400 bg-indigo-500 text-white shadow-[0_0_24px_rgba(99,102,241,0.75)]"
              : "border-indigo-400/45 bg-surface text-accent-text shadow-[0_0_18px_rgba(99,102,241,0.28)]",
          )}
        >
          {complete ? <Check size={16} aria-label="Completed" /> : String(phase.order).padStart(2, "0")}
        </div>
      </div>

      {/* Right column (desktop odd phases) or mobile card */}
      <div className="md:hidden">
        <PhaseMilestoneCard phase={phase} done={done} total={total} percent={percent} complete={complete} />
      </div>

      {/* Empty opposite side on desktop to keep balanced alternating rhythm */}
      <div
        className={cn(
          "hidden pt-7 md:flex md:flex-col",
          isLeft ? "order-3 items-start pl-8 text-left" : "order-1 items-end pr-8 text-right",
        )}
      >
        <span className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
          Days {phase.startDay}–{phase.endDay}
        </span>
        <span className="mt-1 text-xs text-subtle">{phase.level}</span>
      </div>
    </motion.li>
  );
}

function PhaseMilestoneCard({
  phase,
  done,
  total,
  percent,
  complete,
}: {
  phase: Phase;
  done: number;
  total: number;
  percent: number;
  complete: boolean;
}) {
  return (
    <Link href={`/phases/${phase.slug}`} className="group block rounded-2xl focus-visible:outline-2">
      <SpotlightCard
        interactive
        className={cn(
          "p-4 xs:p-5 lg:p-6",
          complete && "border-indigo-400/35 bg-indigo-500/[0.06]",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <PhaseIcon icon={phase.icon} size="md" active={complete} />
            <div>
              <p className="font-mono text-[11px] tracking-wider text-accent-text uppercase md:hidden">
                Days {phase.startDay}–{phase.endDay} · {phase.level}
              </p>
              <h3 className="text-lg font-semibold tracking-tight text-ink">{phase.title}</h3>
            </div>
          </div>
          <ArrowUpRight
            size={18}
            className="shrink-0 text-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-300"
            aria-hidden
          />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">{phase.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {phase.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-line bg-pill-bg px-2.5 py-0.5 text-[11px] text-ink-soft"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <ProgressBar value={percent} label={`${phase.title} progress`} />
          <span className="font-mono text-[11px] text-subtle tabular-nums">
            {done}/{total}
          </span>
        </div>
      </SpotlightCard>
    </Link>
  );
}

/** Scroll-driven vertical luminous pathway through all 10 phases. */
export function VerticalRoadmapPath({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {/* Base dim vertical rail */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-6 bottom-6 left-[17px] w-px bg-line-strong xs:left-[21px] md:left-1/2 md:-translate-x-1/2"
      />

      {/* Scroll-linked electric glowing beam */}
      <motion.div
        aria-hidden
        style={{ scaleY }}
        className="pointer-events-none absolute top-6 bottom-6 left-[17px] w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-400 via-indigo-500 to-violet-400 shadow-[0_0_16px_rgba(129,140,248,0.85)] xs:left-[21px] md:left-1/2 md:-translate-x-1/2"
      />

      <ol className="space-y-6 xs:space-y-8 md:space-y-12 xl:space-y-14">
        {phases.map((phase, index) => (
          <PhaseMilestone key={phase.slug} phase={phase} index={index} />
        ))}
      </ol>
    </div>
  );
}
