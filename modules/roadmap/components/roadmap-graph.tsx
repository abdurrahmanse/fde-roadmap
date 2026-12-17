"use client";

import { useMemo, useState } from "react";
import { Background, BackgroundVariant, Controls, MiniMap, ReactFlow, ReactFlowProvider } from "@xyflow/react";
import { buildRoadmapGraph, type PhaseFlowNode } from "../graph";
import { matchesTrack, type TrackFilter } from "../data/tracks";
import { PhaseNode } from "./phase-node";
import { PhaseDetailPanel } from "./phase-detail-panel";
import { cn } from "@/shared/lib/cn";

const nodeTypes = { phase: PhaseNode };

interface RoadmapGraphProps {
  className?: string;
  interactive?: boolean;
  activeTier?: TrackFilter;
}

function Graph({ className, interactive = true, activeTier = "all" }: RoadmapGraphProps) {
  const { nodes: baseNodes, edges: baseEdges } = useMemo(() => buildRoadmapGraph(), []);
  const [selected, setSelected] = useState<string | null>(null);

  const styledNodes = useMemo(
    () =>
      baseNodes.map((node) => ({
        ...node,
        selected: node.id === selected,
        data: {
          ...node.data,
          dimmed: activeTier !== "all" && !matchesTrack(node.data.phase, activeTier),
        },
      })),
    [baseNodes, selected, activeTier],
  );

  const activeNodeIds = useMemo(
    () => new Set(styledNodes.filter((n) => !n.data.dimmed).map((n) => n.id)),
    [styledNodes],
  );

  const styledEdges = useMemo(
    () =>
      baseEdges.map((edge) => {
        const active =
          activeTier === "all" ||
          (activeNodeIds.has(edge.source) && activeNodeIds.has(edge.target));
        return {
          ...edge,
          animated: active,
          style: {
            ...edge.style,
            opacity: active ? 1 : 0.2,
          },
        };
      }),
    [baseEdges, activeTier, activeNodeIds],
  );

  const selectedPhase = baseNodes.find((n) => n.id === selected)?.data.phase;

  return (
    <div
      className={cn(
        "glass relative h-[460px] overflow-hidden rounded-2xl xs:h-[520px] sm:rounded-3xl md:h-[640px] lg:h-[740px] 2xl:h-[800px]",
        className,
      )}
    >
      <ReactFlow
        nodes={styledNodes}
        edges={styledEdges}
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
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1.2} color="var(--rf-dot)" />

        {interactive && (
          <div className="glass pointer-events-none absolute top-4 left-4 z-10 hidden rounded-full px-3.5 py-1.5 font-mono text-[11px] text-muted sm:block">
            Click any stage to inspect · Drag to pan
          </div>
        )}

        {interactive && !selectedPhase && (
          <div className="glass pointer-events-none absolute top-4 right-4 z-10 hidden items-center gap-3 rounded-full px-3.5 py-1.5 font-mono text-[10px] text-muted md:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-emerald-400" /> Done
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-sky-400" /> Prerequisite Flow
            </span>
          </div>
        )}

        {interactive && <Controls showInteractive={false} position="bottom-left" />}
        {interactive && (
          <MiniMap
            pannable
            zoomable
            position="bottom-right"
            className="!hidden md:!block !rounded-xl !border !border-line"
            maskColor="var(--rf-mask)"
            nodeColor="#38bdf8"
          />
        )}
      </ReactFlow>

      {selectedPhase && (
        <PhaseDetailPanel
          phase={selectedPhase}
          onClose={() => setSelected(null)}
          onSelectPhase={(slug) => setSelected(slug)}
        />
      )}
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
