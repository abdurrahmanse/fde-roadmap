import Link from "next/link";
import { Tile } from "@/shared/ui/tile";
import { SectionHeading } from "@/shared/ui/section-heading";
import { RoadmapGraph } from "@/modules/roadmap/components/roadmap-graph";

export function GraphPreview() {
  return (
    <Tile tone="dark">
      <SectionHeading
        title="See the whole path at a glance."
        description="Every phase, every prerequisite. Click a node to see what you will learn and how long it takes."
      />
      <RoadmapGraph />
      <p className="mt-8 text-center">
        <Link href="/roadmap" className="text-link text-[17px]">Open the full roadmap &rsaquo;</Link>
      </p>
    </Tile>
  );
}
