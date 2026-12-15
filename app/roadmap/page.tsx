import type { Metadata } from "next";
import { PageHeader } from "@/shared/ui/page-header";
import { RoadmapExplorer } from "@/modules/roadmap/components/roadmap-explorer";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "Explore every phase as a scroll-driven journey or an interactive dependency graph.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Roadmap"
        title="Your path, step by step."
        description="Filter the interactive Bento explorer by track, or switch to the dependency graph to inspect prerequisites."
      />
      <section className="container-page pb-16">
        <RoadmapExplorer />
      </section>
    </>
  );
}
