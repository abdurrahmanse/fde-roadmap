import type { Metadata } from "next";
import Image from "next/image";
import { Tile } from "@/shared/ui/tile";
import { PageHeader } from "@/shared/ui/page-header";
import { RoadmapGraph } from "@/modules/roadmap/components/roadmap-graph";

export const metadata: Metadata = { title: "Roadmap", description: "The interactive graph of every phase and prerequisite." };

export default function RoadmapPage() {
  return (
    <>
      <Tile tone="black" className="pt-16 pb-12">
        <PageHeader eyebrow="Roadmap" title="Your path, as a graph." description="Arrows show what to learn before what. Branches can be taken in any order. Click a node for details." />
        <div className="relative mx-auto mt-12 aspect-[16/7] max-w-4xl overflow-hidden rounded-[18px]">
          <Image src="/images/path.jpg" alt="A glowing winding path across glass platforms" fill priority sizes="896px" className="object-cover" />
        </div>
      </Tile>
      <Tile tone="dark" className="pt-0">
        <RoadmapGraph className="h-[820px]" />
      </Tile>
    </>
  );
}
