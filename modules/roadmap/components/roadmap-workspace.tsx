"use client";

import { Suspense, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Compass } from "lucide-react";
import { SectionDivider } from "@/shared/ui/divider";
import { SectionHeading } from "@/shared/ui/section-heading";
import type { TrackFilter } from "../data/tracks";
import { explorerSectionCopy } from "../data/roadmap-page";
import { RoadmapBreakdownSection } from "./roadmap-breakdown-section";
import { RoadmapExplorer, type ExplorerView } from "./roadmap-explorer";
import { RoadmapHero } from "./roadmap-hero";
import { TierLadderStrip } from "./tier-ladder-strip";

function parseView(raw: string | null): ExplorerView {
  if (raw === "graph" || raw === "missions") return raw;
  return "bento";
}

function parseTier(raw: string | null): TrackFilter {
  if (raw === "entry" || raw === "mid" || raw === "senior" || raw === "pro-max") return raw;
  return "all";
}

function scrollToExplorer() {
  document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function RoadmapWorkspaceInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const view = parseView(searchParams.get("view"));
  const tier = parseTier(searchParams.get("tier"));

  const updateParams = useCallback(
    (nextView: ExplorerView, nextTier: TrackFilter) => {
      const params = new URLSearchParams();
      if (nextView !== "bento") params.set("view", nextView);
      if (nextTier !== "all") params.set("tier", nextTier);
      const qs = params.toString();
      router.replace(qs ? `/roadmap?${qs}` : "/roadmap", { scroll: false });
    },
    [router],
  );

  const handleJumpToGraph = useCallback(() => {
    updateParams("graph", tier);
    scrollToExplorer();
  }, [tier, updateParams]);

  const handleSelectTierFromLadder = useCallback(
    (nextTier: TrackFilter) => {
      updateParams(view, nextTier);
      scrollToExplorer();
    },
    [view, updateParams],
  );

  return (
    <>
      <RoadmapHero onJumpToGraph={handleJumpToGraph} />
      <SectionDivider />
      <TierLadderStrip activeTier={tier} onSelectTier={handleSelectTierFromLadder} />
      <SectionDivider />
      <section id="explorer" className="container-page scroll-mt-24 py-10 sm:py-14 lg:py-16">
        <SectionHeading
          eyebrow={explorerSectionCopy.eyebrow}
          icon={<Compass size={12} aria-hidden />}
          title={explorerSectionCopy.title}
          description={explorerSectionCopy.description}
        />
        <RoadmapExplorer
          view={view}
          onViewChange={(nextView) => updateParams(nextView, tier)}
          tier={tier}
          onTierChange={(nextTier) => updateParams(view, nextTier)}
        />
      </section>
      <SectionDivider />
      <RoadmapBreakdownSection />
    </>
  );
}

/** Static/SSR fallback while useSearchParams resolves. */
function RoadmapWorkspaceFallback() {
  return (
    <>
      <RoadmapHero onJumpToGraph={scrollToExplorer} />
      <SectionDivider />
      <TierLadderStrip activeTier="all" onSelectTier={scrollToExplorer} />
      <SectionDivider />
      <section id="explorer" className="container-page scroll-mt-24 py-10 sm:py-14 lg:py-16">
        <SectionHeading
          eyebrow={explorerSectionCopy.eyebrow}
          icon={<Compass size={12} aria-hidden />}
          title={explorerSectionCopy.title}
          description={explorerSectionCopy.description}
        />
        <RoadmapExplorer view="bento" tier="all" />
      </section>
      <SectionDivider />
      <RoadmapBreakdownSection />
    </>
  );
}

export function RoadmapWorkspace() {
  return (
    <Suspense fallback={<RoadmapWorkspaceFallback />}>
      <RoadmapWorkspaceInner />
    </Suspense>
  );
}
