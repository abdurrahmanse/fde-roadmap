"use client";

import { useMemo, useState } from "react";
import { Background, BackgroundVariant, Controls, MiniMap, ReactFlow, ReactFlowProvider } from "@xyflow/react";
import { buildRoadmapGraph, type PhaseFlowNode } from "../graph";
import { PhaseNode } from "./phase-node";
import { PhaseDetailPanel } from "./phase-detail-panel";
import { cn } from "@/shared/lib/cn";

const nodeTypes = { phase: PhaseNode };

interface RoadmapGraphProps {
  className?: string;
  interactive?: boolean;
}

function Graph({ className, interactive = true }: RoadmapGraphProps) {
  const { nodes, edges } = useMemo(() => buildRoadmapGraph(), []);
  const [selected, setSelected] = useState<string | null>(null);
  const selectedPhase = nodes.find((n) => n.id === selected)?.data.phase;

  return (
    <div className={cn("glass relative h-[480px] overflow-hidden rounded-2xl xs:h-[540px] sm:rounded-3xl md:h-[660px] lg:h-[760px] 2xl:h-[820px]", className)}>
      <ReactFlow
        nodes={nodes.map((n) => ({ ...n, selected: n.id === selected }))}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.14 }}
        minZoom={0.35}
        maxZoom={1.4}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={interactive}
        panOnDrag={interactive}
        zoomOnScroll={false}
        zoomOnPinch={interactive}
        preventScrolling={false}
        onNodeClick={interactive ? (_, node: PhaseFlowNode) => setSelected(node.id) : undefined}
        onPaneClick={() => setSelected(null)}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1.2} color="var(--rf-dot)" />
        {interactive && <Controls showInteractive={false} position="bottom-left" />}
        {interactive && (
          <MiniMap
            pannable
            zoomable
            position="bottom-right"
            className="!hidden md:!block !rounded-xl !border !border-line"
            maskColor="var(--rf-mask)"
            nodeColor="#818cf8"
          />
        )}
      </ReactFlow>
      {selectedPhase && <PhaseDetailPanel phase={selectedPhase} onClose={() => setSelected(null)} />}
    </div>
  );
}

export function RoadmapGraph(props: RoadmapGraphProps) {
  return (
    <ReactFlowProvider>
      <Graph {...props} />
    </ReactFlowProvider>
  );
}
