import type { Metadata } from "next";
import Image from "next/image";
import { Tile } from "@/shared/ui/tile";
import { PageHeader } from "@/shared/ui/page-header";
import { ResourceExplorer } from "@/modules/resources/components/resource-explorer";

export const metadata: Metadata = { title: "Resources", description: "Curated docs, courses, books and tools." };

export default function ResourcesPage() {
  return (
    <>
      <Tile tone="black" className="pt-16 pb-0 text-center">
        <PageHeader eyebrow="Resources" title="The best material, curated." description="Search every resource across the roadmap and filter by type." />
        <div className="relative mx-auto mt-14 aspect-[16/7] max-w-5xl overflow-hidden rounded-t-[18px]">
          <Image src="/images/resources.jpg" alt="Floating glass books lit by soft light" fill priority sizes="1024px" className="object-cover" />
        </div>
      </Tile>
      <Tile tone="parchment">
        <ResourceExplorer />
      </Tile>
    </>
  );
}
