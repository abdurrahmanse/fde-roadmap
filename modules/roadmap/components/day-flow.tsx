"use client";

import { useMemo } from "react";
import { Background, BackgroundVariant, ReactFlow, ReactFlowProvider } from "@xyflow/react";
import type { Phase } from "../types";
import { buildDayFlowGraph } from "../data/day-flow-layout";
import { DayNodeView } from "./day-node";

const nodeTypes = { day: DayNodeView };

function Flow({ phase }: { phase: Phase }) {
  const { nodes, edges } = useMemo(() => buildDayFlowGraph(phase), [phase]);

  return (
    <div className="glass h-[280px] overflow-hidden rounded-2xl lg:h-[320px] 2xl:h-[360px]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.16 }}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        preventScrolling={false}
      >
        <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="var(--rf-dot)" />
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
