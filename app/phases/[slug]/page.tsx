import { Suspense } from "react";
import type { Metadata } from "next";
import { PhaseDetails } from "@/modules/phases/components/phase-details";
import { phases } from "@/modules/roadmap/data";

export const metadata: Metadata = {
  title: "Phase Details",
  description: "Day-by-day tasks, outcomes, and capstone project for this roadmap phase.",
};

export function generateStaticParams() {
  return phases.map((p) => ({ slug: p.slug }));
}

function PhaseFallback() {
  return (
    <div className="container-page mx-auto max-w-4xl pt-36 pb-20">
      <div className="glass h-44 animate-pulse rounded-3xl" />
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="glass h-28 animate-pulse rounded-2xl" />
        <div className="glass h-28 animate-pulse rounded-2xl" />
        <div className="glass h-28 animate-pulse rounded-2xl" />
      </div>
    </div>
  );
}

export default function PhasePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<PhaseFallback />}>
      <PhaseDetails params={params} />
    </Suspense>
  );
}
