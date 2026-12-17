import { Suspense } from "react";
import type { Metadata } from "next";
import { PhaseDetails } from "@/modules/phases/components/phase-details";
import { PhaseFallback } from "@/modules/phases/components/phase-fallback";
import { phases } from "@/modules/roadmap/data";
import { siteConfig } from "@/shared/config/site";

const title = "Phase Curriculum";
const description =
  "Day-by-day tasks, key outcomes, capstone build, and curated resources for this FDE Roadmap phase.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} · ${siteConfig.name}`,
    description,
  },
  twitter: {
    title: `${title} · ${siteConfig.name}`,
    description,
  },
};

export function generateStaticParams() {
  return phases.map((p) => ({ slug: p.slug }));
}

export default function PhasePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<PhaseFallback />}>
      <PhaseDetails params={params} />
    </Suspense>
  );
}
