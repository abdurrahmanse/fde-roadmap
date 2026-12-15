"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { PhaseIcon } from "@/shared/ui/phase-chip";
import { ProgressBar } from "@/modules/progress/components/progress-bar";
import { usePhaseProgress } from "@/modules/progress/hooks";
import { cn } from "@/shared/lib/cn";
import type { PhaseFlowNode } from "../graph";
import { NODE_HEIGHT, NODE_WIDTH } from "../graph";

export function PhaseNode({ data, selected }: NodeProps<PhaseFlowNode>) {
  const { phase } = data;
  const { done, total, percent } = usePhaseProgress(phase);

  return (
    <div
      className={cn(
        "cursor-pointer rounded-[18px] border bg-card p-4 text-fg transition-transform duration-300 hover:-translate-y-0.5",
        selected ? "border-link" : "border-line",
      )}
      style={{ width: NODE_WIDTH, minHeight: NODE_HEIGHT }}
    >
      <Handle type="target" position={Position.Top} className="!size-2 !border-0 !bg-[#2997ff]" />
      <div className="flex items-center gap-3">
        <PhaseIcon icon={phase.icon} size="sm" />
        <div className="min-w-0">
          <p className="t-fine text-fg-muted">
            Phase {String(phase.order).padStart(2, "0")} · Days {phase.startDay}–{phase.endDay}
          </p>
          <p className="t-body-strong truncate">{phase.title}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {phase.skills.slice(0, 3).map((s) => (
          <span key={s} className="t-fine rounded-full border border-line px-2 py-0.5 text-fg-muted">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <ProgressBar value={percent} label={`${phase.title} progress`} />
        <span className="t-fine text-fg-muted tabular-nums">
          {done}/{total}
        </span>
      </div>
      <Handle type="source" position={Position.Bottom} className="!size-2 !border-0 !bg-[#2997ff]" />
    </div>
  );
}
