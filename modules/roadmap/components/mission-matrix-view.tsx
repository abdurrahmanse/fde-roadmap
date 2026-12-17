"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, FolderGit2, Layers } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { useMounted } from "@/shared/lib/use-mounted";
import { cn } from "@/shared/lib/cn";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { useProgress } from "@/modules/progress/store";
import { phases } from "../data";
import { matchesTrack, type TrackFilter } from "../data/tracks";

interface MissionMatrixViewProps {
  activeTier: TrackFilter;
}

/** Field Missions Matrix listing capstone deliverables across filtered FDE stages. */
export function MissionMatrixView({ activeTier }: MissionMatrixViewProps) {
  const completed = useProgress((s) => s.completed);
  const mounted = useMounted();
  const activeCompleted = mounted ? completed : [];
  const visible = phases.filter((p) => matchesTrack(p, activeTier));

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2 lg:gap-5">
      {visible.map((phase) => {
        const num = String(phase.order).padStart(2, "0");
        const done = phase.days.filter((d) => activeCompleted.includes(d.day)).length;
        const total = phase.days.length;
        const percent = Math.round((done / total) * 100);
        const complete = percent === 100;

        return (
          <Link
            key={phase.slug}
            href={`/phases/${phase.slug}`}
            className="group block h-full rounded-2xl focus-visible:outline-2"
          >
            <SpotlightCard
              interactive
              featured={phase.order === 10}
              className={cn(
                "flex h-full flex-col justify-between p-4 xs:p-5 lg:p-6",
                complete && "border-emerald-400/50 bg-emerald-500/[0.06]",
              )}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <PhaseIcon icon={phase.icon} size="md" active={complete || phase.order === 10} />
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] tracking-wider text-accent-text uppercase">
                        <span>Mission {num}</span>
                        <span className="text-subtle">·</span>
                        <span className="text-muted">{phase.years}</span>
                        <span className="text-subtle">·</span>
                        <span className="text-subtle">{phase.level}</span>
                      </div>
                      <h3 className="mt-0.5 font-display text-lg font-semibold tracking-tight text-ink">
                        {phase.project.title}
                      </h3>
                    </div>
                  </div>

                  <Badge variant={complete ? "success" : "neutral"} size="sm">
                    {complete ? "Shipped" : `${percent}%`}
                  </Badge>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-muted">
                  {phase.project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {phase.project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-pill-bg px-2.5 py-1 text-xs text-ink-soft"
                    >
                      <CheckCircle2 size={11} className="shrink-0 text-accent-text" aria-hidden />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-line pt-4">
                <div className="flex items-center justify-between gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <FolderGit2 size={13} className="shrink-0 text-accent-text" aria-hidden />
                    <span className="truncate">{phase.title}</span>
                  </span>
                  <div className="flex shrink-0 items-center gap-2.5 font-mono text-[11px] text-subtle tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Layers size={11} aria-hidden />
                      {total}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} aria-hidden />
                      {phase.totalHours}h
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ProgressBar value={percent} label={`${phase.project.title} progress`} />
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-accent-text">
                    Open
                    <ArrowUpRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Link>
        );
      })}
    </div>
  );
}
