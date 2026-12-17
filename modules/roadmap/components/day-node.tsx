"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Check, Clock } from "lucide-react";
import { useMounted } from "@/shared/lib/use-mounted";
import { useProgress } from "@/modules/progress/store";
import { cn } from "@/shared/lib/cn";
import type { DayFlowNode } from "../data/day-flow-layout";

export function DayNodeView({ data }: NodeProps<DayFlowNode>) {
  const storedDone = useProgress((s) => s.completed.includes(data.day.day));
  const mounted = useMounted();
  const done = mounted && storedDone;

  return (
    <div
      className={cn(
        "glass-strong w-[215px] rounded-xl p-3.5 text-ink transition-colors",
        done && "border-emerald-400/55 bg-emerald-500/[0.09]",
      )}
    >
      <Handle id="l-in" type="target" position={Position.Left} className="!size-1.5 !border-0 !bg-sky-400" />
      <Handle id="r-in" type="target" position={Position.Right} className="!size-1.5 !border-0 !bg-sky-400" />
      <Handle id="t-in" type="target" position={Position.Top} className="!size-1.5 !border-0 !bg-sky-400" />
      <div className="flex items-center justify-between font-mono text-[11px] text-muted">
        <span className="tracking-wider text-accent-text uppercase">M{String(data.day.day).padStart(2, "0")}</span>
        {done ? (
          <Check size={14} className="text-emerald-400" aria-label="Completed" />
        ) : (
          <span className="inline-flex items-center gap-1">
            <Clock size={11} aria-hidden />
            {data.day.hours}h
          </span>
        )}
      </div>
      <p className="mt-1.5 text-sm leading-snug font-medium text-ink">{data.day.title}</p>
      <Handle id="r-out" type="source" position={Position.Right} className="!size-1.5 !border-0 !bg-sky-400" />
      <Handle id="l-out" type="source" position={Position.Left} className="!size-1.5 !border-0 !bg-sky-400" />
      <Handle id="b-out" type="source" position={Position.Bottom} className="!size-1.5 !border-0 !bg-sky-400" />
    </div>
  );
}
