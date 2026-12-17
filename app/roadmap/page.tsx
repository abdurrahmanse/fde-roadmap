import type { Metadata } from "next";
import { PageHeader } from "@/shared/ui/page-header";
import { JsonLd } from "@/shared/ui/json-ld";
import { RoadmapExplorer } from "@/modules/roadmap/components/roadmap-explorer";
import { siteConfig } from "@/shared/config/site";
import { buildRoadmapJsonLd } from "@/shared/seo/schemas";

const title = "Interactive Roadmap";
const description =
  "Explore all 10 phases and 60 days through the interactive Bento Explorer or Prerequisite Dependency Graph.";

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
        eyebrow="Roadmap"
        title="Your path, step by step."
        description="Filter the interactive Bento explorer by track, or switch to the dependency graph to inspect prerequisites."
      />
      <section className="container-page pb-16">
        <RoadmapExplorer />
      </section>
    </>
  );
}
