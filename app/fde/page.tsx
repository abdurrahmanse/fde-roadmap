import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/shared/ui/page-header";
import { SectionDivider } from "@/shared/ui/divider";
import { JsonLd } from "@/shared/ui/json-ld";
import { siteConfig } from "@/shared/config/site";
import { buildFdeJsonLd } from "@/shared/seo/schemas";
import { fdePageCopy } from "@/modules/fde/data/content";
import { FdeHeroVisual } from "@/modules/fde/components/fde-hero-visual";
import { FdeFormulaStrip } from "@/modules/fde/components/fde-formula-strip";
import { FdePillarsGrid } from "@/modules/fde/components/fde-pillars-grid";
import { FdeComparisonGrid } from "@/modules/fde/components/fde-comparison-grid";
import { FdeFaqSection } from "@/modules/fde/components/fde-faq-section";

const title = "What is a Forward Deployed Engineer?";
const description =
  "The FDE formula from Entry (Yr 0) to Pro Max (Yr 5–7+): Systems, Customer Discovery, Cloud Deploy, AI Agents & Platform Leverage.";

export const metadata: Metadata = {
  title: "What is an FDE?",
  description,
  alternates: { canonical: "/fde" },
  openGraph: {
    title: `${title} · ${siteConfig.name}`,
    description,
    url: "/fde",
  },
  twitter: {
    title: `${title} · ${siteConfig.name}`,
    description,
  },
};

export default function FdePage() {
  return (
    <>
      <JsonLd data={buildFdeJsonLd()} />
      <PageHeader
        eyebrow={fdePageCopy.eyebrow}
        title={
          <>
            {fdePageCopy.headlineLead}{" "}
            <span className="text-electric">{fdePageCopy.headlineAccent}</span>{" "}
            {fdePageCopy.headlineTail}
          </>
        }
        description={fdePageCopy.description}
      />

      <section className="container-page space-y-10 pb-12 sm:space-y-12 sm:pb-16 lg:space-y-16 lg:pb-20">
        <FdeHeroVisual />
        <FdeFormulaStrip />
        <FdePillarsGrid />
        <SectionDivider />
        <FdeComparisonGrid />
        <SectionDivider />
        <FdeFaqSection />

        <div className="flex justify-center pt-2">
          <Link href={fdePageCopy.ctaHref} className="btn-primary">
            {fdePageCopy.ctaLabel} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
