import { MarkerType, type Edge, type Node } from "@xyflow/react";
import type { Day, Phase } from "../types";

export type DayFlowNode = Node<{ day: Day }, "day">;

export function buildDayFlowGraph(phase: Phase): { nodes: DayFlowNode[]; edges: Edge[] } {
  const perRow = 3;
  const nodes: DayFlowNode[] = phase.days.map((day, i) => {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const x = (row % 2 === 0 ? col : perRow - 1 - col) * 270;
    return {
      id: String(day.day),
      type: "day",
      position: { x, y: row * 130 },
      data: { day },
      draggable: false,
    };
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
      style: { stroke: "#38bdf8", strokeWidth: 1.5 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "#38bdf8" },
    };
  });

  return { nodes, edges };
}
