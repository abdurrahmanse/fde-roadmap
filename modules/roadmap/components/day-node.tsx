"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Check } from "lucide-react";
import { useProgress } from "@/modules/progress/store";
import { cn } from "@/shared/lib/cn";
import type { DayFlowNode } from "../data/day-flow-layout";

export function DayNodeView({ data }: NodeProps<DayFlowNode>) {
  const done = useProgress((s) => s.completed.includes(data.day.day));

  return (
    <div
      className={cn(
        "glass-strong w-[215px] rounded-xl p-3.5 text-ink transition-colors",
        done && "border-indigo-400/60 bg-accent-soft",
      )}
    >
      <Handle id="l-in" type="target" position={Position.Left} className="!size-1.5 !border-0 !bg-indigo-400" />
      <Handle id="r-in" type="target" position={Position.Right} className="!size-1.5 !border-0 !bg-indigo-400" />
      <Handle id="t-in" type="target" position={Position.Top} className="!size-1.5 !border-0 !bg-indigo-400" />
      <div className="flex items-center justify-between font-mono text-[11px] text-muted">
        <span className="tracking-wider text-accent-text uppercase">Day {data.day.day}</span>
        {done ? (
          <Check size={14} className="text-accent-text" aria-label="Completed" />
        ) : (
          <span>{data.day.hours}h</span>
        )}
      </div>
      <p className="mt-1.5 text-sm leading-snug font-medium text-ink">{data.day.title}</p>
      <Handle id="r-out" type="source" position={Position.Right} className="!size-1.5 !border-0 !bg-indigo-400" />
      <Handle id="l-out" type="source" position={Position.Left} className="!size-1.5 !border-0 !bg-indigo-400" />
      <Handle id="b-out" type="source" position={Position.Bottom} className="!size-1.5 !border-0 !bg-indigo-400" />
    </div>
  );
}
