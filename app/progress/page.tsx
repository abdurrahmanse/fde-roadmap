import type { Metadata } from "next";
import { Tile } from "@/shared/ui/tile";
import { PageHeader } from "@/shared/ui/page-header";
import { ProgressDashboard } from "@/modules/progress/components/progress-dashboard";

export const metadata: Metadata = { title: "Progress", description: "Track your journey." };

export default function ProgressPage() {
  return (
    <>
      <Tile tone="light" className="pt-16 pb-10">
        <PageHeader eyebrow="Progress" title="Your journey so far." description="Stored privately in your browser. Nothing leaves your device." />
      </Tile>
      <Tile tone="parchment" className="pt-14">
        <ProgressDashboard />
      </Tile>
    </>
  );
}
