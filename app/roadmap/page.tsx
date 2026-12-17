import type { Metadata } from "next";
import { PageHeader } from "@/shared/ui/page-header";
import { JsonLd } from "@/shared/ui/json-ld";
import { RoadmapExplorer } from "@/modules/roadmap/components/roadmap-explorer";
import { siteConfig } from "@/shared/config/site";
import { buildRoadmapJsonLd } from "@/shared/seo/schemas";

const title = "0–7 Year FDE Roadmap";
const description =
  "Explore all 10 FDE stages from Entry (Yr 0) to Pro Max (Yr 5–7+) via the Tier Bento Explorer or Dependency Graph.";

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
      <PageHeader
        eyebrow="0–7 Year Formula"
        title="Your path from Entry to Pro Max."
        description="Filter by FDE tier, or inspect stage prerequisites in the interactive graph."
      />
      <section className="container-page pb-16">
        <RoadmapExplorer />
      </section>
    </>
  );
}
