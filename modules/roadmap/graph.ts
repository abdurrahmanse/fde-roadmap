import { MarkerType, type Edge, type Node } from "@xyflow/react";
import { phases } from "./data";
import type { Phase } from "./types";

export const NODE_WIDTH = 280;
export const NODE_HEIGHT = 150;
const COL_GAP = 40;
const ROW_GAP = 90;

export interface PhaseNodeData extends Record<string, unknown> {
  phase: Phase;
  dimmed?: boolean;
}
export type PhaseFlowNode = Node<PhaseNodeData, "phase">;

/** Depth = longest chain of prerequisites leading to the phase. */
function computeDepths() {
  const depth = new Map<string, number>();
  const visit = (slug: string): number => {
    const known = depth.get(slug);
    if (known !== undefined) return known;
    const phase = phases.find((p) => p.slug === slug)!;
    const d = phase.prerequisites.length ? 1 + Math.max(...phase.prerequisites.map(visit)) : 0;
    depth.set(slug, d);
    return d;
  };
  phases.forEach((p) => visit(p.slug));
  return depth;
}

export function buildRoadmapGraph(): { nodes: PhaseFlowNode[]; edges: Edge[] } {
  const depth = computeDepths();
  const rows = new Map<number, Phase[]>();
  phases.forEach((p) => {
    const d = depth.get(p.slug)!;
    rows.set(d, [...(rows.get(d) ?? []), p]);
  });

  const nodes: PhaseFlowNode[] = [];
  rows.forEach((row, d) => {
    const rowWidth = row.length * NODE_WIDTH + (row.length - 1) * COL_GAP;
    row.forEach((phase, i) => {
      nodes.push({
        id: phase.slug,
        type: "phase",
        position: {
          x: -rowWidth / 2 + i * (NODE_WIDTH + COL_GAP),
          y: d * (NODE_HEIGHT + ROW_GAP),
        },
        data: { phase },
        draggable: false,
      });
    });
  });

  // Only draw edges between adjacent depth levels to keep the graph readable.
  const edges: Edge[] = phases.flatMap((phase) =>
    phase.prerequisites
      .filter((pre) => depth.get(pre) === depth.get(phase.slug)! - 1)
      .map((pre) => ({
        id: `${pre}->${phase.slug}`,
        source: pre,
        target: phase.slug,
        type: "default",
        animated: true,
        style: { strokeWidth: 1.75, stroke: "#38bdf8", strokeDasharray: "6 6" },
        markerEnd: { type: MarkerType.ArrowClosed, color: "#38bdf8" },
      })),
  );

  return { nodes, edges };
}
