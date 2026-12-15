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
        "glass-strong cursor-pointer rounded-2xl p-4 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-400/50",
        selected && "border-indigo-400 shadow-[0_0_32px_rgba(99,102,241,0.35)]",
      )}
      style={{ width: NODE_WIDTH, minHeight: NODE_HEIGHT }}
    >
      <Handle type="target" position={Position.Top} className="!size-2 !border-0 !bg-indigo-400" />
      <div className="flex items-center gap-3">
        <PhaseIcon icon={phase.icon} size="sm" active={selected || percent === 100} />
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-wider text-indigo-300 uppercase">
            Phase {String(phase.order).padStart(2, "0")} · Days {phase.startDay}–{phase.endDay}
          </p>
          <p className="truncate text-sm font-semibold tracking-tight text-white">{phase.title}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {phase.skills.slice(0, 3).map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-white/75"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <ProgressBar value={percent} label={`${phase.title} progress`} />
        <span className="font-mono text-[11px] text-subtle tabular-nums">
          {done}/{total}
        </span>
      </div>
      <Handle type="source" position={Position.Bottom} className="!size-2 !border-0 !bg-indigo-400" />
    </div>
  );
}
