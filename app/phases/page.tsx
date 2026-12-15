import type { Metadata } from "next";
import { Tile } from "@/shared/ui/tile";
import { PageHeader } from "@/shared/ui/page-header";
import { PhaseCard } from "@/modules/phases/components/phase-card";
import { phases } from "@/modules/roadmap/data";

export const metadata: Metadata = { title: "Phases", description: "All ten phases of the roadmap." };

export default function PhasesPage() {
  return (
    <>
      <Tile tone="parchment" className="pt-16 pb-14">
        <PageHeader eyebrow="Phases" title="Ten phases to fluency." description="Each builds on the last. Open any phase for its day-by-day plan, project and resources." />
      </Tile>
      <Tile tone="light">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((p) => <PhaseCard key={p.slug} phase={p} />)}
        </div>
      </Tile>
    </>
  );
}
