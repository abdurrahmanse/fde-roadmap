"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs } from "radix-ui";
import type { TrackFilter } from "../data/tracks";
import { JourneyBento } from "./journey-bento";
import { MissionMatrixView } from "./mission-matrix-view";
import { RoadmapGraph } from "./roadmap-graph";
import { RoadmapToolbar } from "./roadmap-toolbar";

export type ExplorerView = "bento" | "graph" | "missions";

interface RoadmapExplorerProps {
  view?: ExplorerView;
  onViewChange?: (view: ExplorerView) => void;
  tier?: TrackFilter;
  onTierChange?: (tier: TrackFilter) => void;
}

function parseView(raw: string | null): ExplorerView {
  if (raw === "graph" || raw === "missions") return raw;
  return "bento";
}

function RoadmapExplorerInner({
  view: controlledView,
  onViewChange,
  tier: controlledTier,
  onTierChange,
}: RoadmapExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [localTier, setLocalTier] = useState<TrackFilter>("all");

  const view = controlledView ?? parseView(searchParams.get("view"));
  const tier = controlledTier ?? localTier;

  const handleViewChange = (next: string) => {
    const mode = parseView(next);
    if (onViewChange) {
      onViewChange(mode);
      return;
    }
    router.replace(mode === "bento" ? "/roadmap" : `/roadmap?view=${mode}`, { scroll: false });
  };

  const handleTierChange = (nextTier: TrackFilter) => {
    if (onTierChange) {
      onTierChange(nextTier);
      return;
    }
    setLocalTier(nextTier);
  };

  return (
    <Tabs.Root value={view} onValueChange={handleViewChange}>
      <RoadmapToolbar tier={tier} onTierChange={handleTierChange} />

      <Tabs.Content value="bento" className="outline-none">
        <JourneyBento track={tier} onTrackChange={handleTierChange} hideFilterBar />
      </Tabs.Content>

      <Tabs.Content value="graph" className="outline-none">
        <RoadmapGraph activeTier={tier} />
      </Tabs.Content>

      <Tabs.Content value="missions" className="outline-none">
        <MissionMatrixView activeTier={tier} />
      </Tabs.Content>
    </Tabs.Root>
  );
}

export function RoadmapExplorer(props: RoadmapExplorerProps) {
  return (
    <Suspense fallback={<JourneyBento hideFilterBar />}>
      <RoadmapExplorerInner {...props} />
    </Suspense>
  );
}
