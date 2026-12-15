import { Hero } from "@/modules/landing/components/hero";
import { StatsStrip } from "@/modules/landing/components/stats-strip";
import { GraphPreview } from "@/modules/landing/components/graph-preview";
import { PhaseGrid } from "@/modules/landing/components/phase-grid";
import { FdeTeaser } from "@/modules/landing/components/fde-teaser";
import { ExploreTiles } from "@/modules/landing/components/explore-tiles";
import { FinalCta } from "@/modules/landing/components/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <PhaseGrid />
      <GraphPreview />
      <ExploreTiles />
      <FdeTeaser />
      <FinalCta />
    </>
  );
}
