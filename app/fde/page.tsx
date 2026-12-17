import type { Metadata } from "next";
import { siteConfig } from "@/shared/config/site";
import { buildFdeJsonLd } from "@/shared/seo/schemas";
import { SectionDivider } from "@/shared/ui/divider";
import { JsonLd } from "@/shared/ui/json-ld";
import { FdeComparisonGrid } from "@/modules/fde/components/fde-comparison-grid";
import { FdeCtaBanner } from "@/modules/fde/components/fde-cta-banner";
import { FdeFaqSection } from "@/modules/fde/components/fde-faq-section";
import { FdeFieldSprint } from "@/modules/fde/components/fde-field-sprint";
import { FdeFormulaStrip } from "@/modules/fde/components/fde-formula-strip";
import { FdeHeroSection } from "@/modules/fde/components/fde-hero-section";
import { FdePillarsGrid } from "@/modules/fde/components/fde-pillars-grid";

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
      <FdeHeroSection />
      <SectionDivider />
      <FdeFormulaStrip />
      <SectionDivider />
      <FdePillarsGrid />
      <SectionDivider />
      <FdeComparisonGrid />
      <SectionDivider />
      <FdeFieldSprint />
      <SectionDivider />
      <FdeFaqSection />
      <FdeCtaBanner />
    </>
  );
}
