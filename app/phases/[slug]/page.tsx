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

export default function PhasePage() {
  return <PhaseDetails />;
}
