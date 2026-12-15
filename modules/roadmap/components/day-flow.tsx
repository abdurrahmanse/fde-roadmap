"use client";

import { useMemo } from "react";
import { Background, BackgroundVariant, Handle, MarkerType, Position, ReactFlow, ReactFlowProvider, type Edge, type Node, type NodeProps } from "@xyflow/react";
import { Check } from "lucide-react";
import { useProgress } from "@/modules/progress/store";
import { cn } from "@/shared/lib/cn";
import type { Day, Phase } from "../types";

type DayNode = Node<{ day: Day }, "day">;

function DayNodeView({ data }: NodeProps<DayNode>) {
  const done = useProgress((s) => s.completed.includes(data.day.day));
  return (
    <div
      className={cn("w-[210px] rounded-[11px] border border-line bg-card p-3 text-fg transition-colors", done && "border-link")}
    >
      <Handle id="l-in" type="target" position={Position.Left} className="!size-1.5 !border-0 !bg-[#7a7a7a]" />
      <Handle id="r-in" type="target" position={Position.Right} className="!size-1.5 !border-0 !bg-[#7a7a7a]" />
      <Handle id="t-in" type="target" position={Position.Top} className="!size-1.5 !border-0 !bg-[#7a7a7a]" />
      <div className="flex items-center justify-between text-[11px] text-fg-muted">
        <span className="font-medium tracking-wider uppercase">Day {data.day.day}</span>
        {done ? <Check size={14} className="text-link" aria-label="Completed" /> : <span>{data.day.hours}h</span>}
      </div>
      <p className="mt-1 text-sm leading-snug font-medium">{data.day.title}</p>
      <Handle id="r-out" type="source" position={Position.Right} className="!size-1.5 !border-0 !bg-[#7a7a7a]" />
      <Handle id="l-out" type="source" position={Position.Left} className="!size-1.5 !border-0 !bg-[#7a7a7a]" />
      <Handle id="b-out" type="source" position={Position.Bottom} className="!size-1.5 !border-0 !bg-[#7a7a7a]" />
    </div>
  );
}

const nodeTypes = { day: DayNodeView };

function Flow({ phase }: { phase: Phase }) {
  const { nodes, edges } = useMemo(() => {
    const perRow = 3;
    const nodes: DayNode[] = phase.days.map((day, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      // Serpentine layout: odd rows run right-to-left.
      const x = (row % 2 === 0 ? col : perRow - 1 - col) * 270;
      return { id: String(day.day), type: "day", position: { x, y: row * 130 }, data: { day }, draggable: false };
    });
    const edges: Edge[] = phase.days.slice(1).map((day, i) => {
      const rowChange = Math.floor((i + 1) / perRow) !== Math.floor(i / perRow);
      const reversed = Math.floor(i / perRow) % 2 === 1;
      const handles = rowChange
        ? { sourceHandle: "b-out", targetHandle: "t-in" }
        : reversed
          ? { sourceHandle: "l-out", targetHandle: "r-in" }
          : { sourceHandle: "r-out", targetHandle: "l-in" };
      return {
        id: `e${i}`,
        source: String(phase.days[i].day),
        target: String(day.day),
        type: "smoothstep",
        animated: true,
        ...handles,
        style: { stroke: "#0066cc", strokeWidth: 1.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color: "#0066cc" },
      };
    });
    return { nodes, edges };
  }, [phase]);

  return (
    <div className="tile-light h-[340px] overflow-hidden rounded-[18px] border border-line">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        preventScrolling={false}
        proOptions={{ hideAttribution: true }}
        colorMode="light"
      >
        <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="#d2d2d7" />
      </ReactFlow>
    </div>
  );
}

export function DayFlow({ phase }: { phase: Phase }) {
  return (
    <ReactFlowProvider>
      <Flow phase={phase} />
    </ReactFlowProvider>
  );
}
