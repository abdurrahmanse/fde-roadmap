"use client";

import { Tabs } from "radix-ui";
import { GitBranch, Route } from "lucide-react";
import { VerticalRoadmapPath } from "./vertical-roadmap-path";
import { RoadmapGraph } from "./roadmap-graph";

export function RoadmapExplorer() {
  return (
    <Tabs.Root defaultValue="path">
      <div className="mb-10 flex justify-center">
        <Tabs.List
          aria-label="Roadmap view mode"
          className="glass inline-flex rounded-full p-1"
        >
          <Tabs.Trigger
            value="path"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(129,140,248,0.4)]"
          >
            <Route size={15} /> Journey Path
          </Tabs.Trigger>
          <Tabs.Trigger
            value="graph"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(129,140,248,0.4)]"
          >
            <GitBranch size={15} /> Dependency Graph
          </Tabs.Trigger>
        </Tabs.List>
      </div>

      <Tabs.Content value="path" className="outline-none">
        <VerticalRoadmapPath className="mx-auto max-w-4xl xl:max-w-5xl" />
      </Tabs.Content>

      <Tabs.Content value="graph" className="outline-none">
        <RoadmapGraph />
      </Tabs.Content>
    </Tabs.Root>
  );
}
