import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { Hero } from "@/modules/landing/components/hero";
import { MomentumStrip } from "@/modules/landing/components/momentum-strip";
import { StackRibbon } from "@/modules/landing/components/stack-ribbon";
import { CareerFormulaChart } from "@/modules/landing/components/career-formula-chart";
import { FdeTeaser } from "@/modules/landing/components/fde-teaser";
import { FinalCta } from "@/modules/landing/components/final-cta";
import { journeySectionCopy } from "@/modules/landing/data/content";
import { JourneyBento } from "@/modules/roadmap/components/journey-bento";
import { siteConfig } from "@/shared/config/site";
import { buildHomeJsonLd } from "@/shared/seo/schemas";
import { SectionHeading } from "@/shared/ui/section-heading";
import { SectionDivider } from "@/shared/ui/divider";
import { JsonLd } from "@/shared/ui/json-ld";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Zero to Pro Max Forward Deployed Engineer`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} — Zero to Pro Max Forward Deployed Engineer`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    title: `${siteConfig.name} — Zero to Pro Max Forward Deployed Engineer`,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <Hero />
      <MomentumStrip />
      <StackRibbon />
      <CareerFormulaChart />
      <SectionDivider />
      <section id="journey" className="container-page scroll-mt-20 py-12 sm:py-16 lg:py-24">
        <SectionHeading
          eyebrow={journeySectionCopy.eyebrow}
          icon={<Compass size={12} aria-hidden />}
          title={journeySectionCopy.title}
          description={journeySectionCopy.description}
        />
        <JourneyBento />
      </section>
      <SectionDivider />
      <FdeTeaser />
      <SectionDivider />
      <FinalCta />
    </>
  );
}
