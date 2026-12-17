import type { Metadata } from "next";
import { RoadmapWorkspace } from "@/modules/roadmap/components/roadmap-workspace";
import { siteConfig } from "@/shared/config/site";
import { buildRoadmapJsonLd } from "@/shared/seo/schemas";
import { JsonLd } from "@/shared/ui/json-ld";

const title = "0–7 Year FDE Roadmap";
const description =
  "Explore all 10 FDE stages from Entry (Yr 0) to Pro Max (Yr 5–7+) via the Tier Ladder, Bento Explorer, Dependency Graph, and Field Missions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/roadmap" },
  openGraph: {
    title: `${title} · ${siteConfig.name}`,
    description,
    url: "/roadmap",
  },
  twitter: {
    title: `${title} · ${siteConfig.name}`,
    description,
  },
};

export default function RoadmapPage() {
  return (
    <>
      <JsonLd data={buildRoadmapJsonLd()} />
      <RoadmapWorkspace />
    </>
  );
}
