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
  /** Disable pan/zoom and selection for decorative previews. */
  interactive?: boolean;
}

function Graph({ className, interactive = true }: RoadmapGraphProps) {
  const { nodes, edges } = useMemo(() => buildRoadmapGraph(), []);
  const [selected, setSelected] = useState<string | null>(null);
  const selectedPhase = nodes.find((n) => n.id === selected)?.data.phase;

  return (
    <div className={cn("tile-dark relative h-[760px] overflow-hidden rounded-[18px]", className)}>
      <ReactFlow
        nodes={nodes.map((n) => ({ ...n, selected: n.id === selected }))}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.12 }}
        minZoom={0.3}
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
        colorMode="dark"
      >
        <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} color="#48484a" />
        {interactive && <Controls showInteractive={false} position="bottom-left" />}
        {interactive && (
          <MiniMap
            pannable
            zoomable
            position="bottom-right"
            className="!hidden md:!block !rounded-xl !border !border-line"
            maskColor="rgb(0 0 0 / 0.35)"
            nodeColor="#2997ff"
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
