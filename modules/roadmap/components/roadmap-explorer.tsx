"use client";

import { Tabs } from "radix-ui";
import { GitBranch, LayoutGrid } from "lucide-react";
import { JourneyBento } from "./journey-bento";
import { RoadmapGraph } from "./roadmap-graph";

export function RoadmapExplorer() {
  return (
    <Tabs.Root defaultValue="bento">
      <div className="mb-10 flex justify-center">
        <Tabs.List
          aria-label="Roadmap view mode"
          className="glass inline-flex rounded-full p-1"
        >
          <Tabs.Trigger
            value="bento"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(129,140,248,0.4)]"
          >
            <LayoutGrid size={15} /> Bento Explorer
          </Tabs.Trigger>
          <Tabs.Trigger
            value="graph"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(129,140,248,0.4)]"
          >
            <GitBranch size={15} /> Dependency Graph
          </Tabs.Trigger>
        </Tabs.List>
      </div>

      <Tabs.Content value="bento" className="outline-none">
        <JourneyBento />
      </Tabs.Content>

      <Tabs.Content value="graph" className="outline-none">
        <RoadmapGraph />
      </Tabs.Content>
    </Tabs.Root>
  );
}
