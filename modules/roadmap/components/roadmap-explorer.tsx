"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs } from "radix-ui";
import { GitBranch, LayoutGrid } from "lucide-react";
import { JourneyBento } from "./journey-bento";
import { RoadmapGraph } from "./roadmap-graph";

type ExplorerView = "bento" | "graph";

function RoadmapExplorerInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const view: ExplorerView = searchParams.get("view") === "graph" ? "graph" : "bento";

  const onValueChange = (next: string) => {
    const mode: ExplorerView = next === "graph" ? "graph" : "bento";
    router.replace(mode === "graph" ? "/roadmap?view=graph" : "/roadmap", { scroll: false });
  };

  return (
    <Tabs.Root value={view} onValueChange={onValueChange}>
      <div className="mb-7 flex justify-center sm:mb-10">
        <Tabs.List
          aria-label="Roadmap view mode"
          className="glass inline-flex rounded-full p-1"
        >
          <Tabs.Trigger
            value="bento"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)] xs:gap-2 xs:px-4 xs:text-sm sm:px-5"
          >
            <LayoutGrid size={15} /> Bento Explorer
          </Tabs.Trigger>
          <Tabs.Trigger
            value="graph"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs text-muted transition-all data-[state=active]:bg-accent-soft data-[state=active]:text-ink data-[state=active]:shadow-[inset_0_0_0_1px_rgba(56,189,248,0.45)] xs:gap-2 xs:px-4 xs:text-sm sm:px-5"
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

export function RoadmapExplorer() {
  return (
    <Suspense fallback={<JourneyBento />}>
      <RoadmapExplorerInner />
    </Suspense>
  );
}
