import type { Metadata } from "next";
import { Hero } from "@/modules/landing/components/hero";
import { MomentumStrip } from "@/modules/landing/components/momentum-strip";
import { FdeTeaser } from "@/modules/landing/components/fde-teaser";
import { FinalCta } from "@/modules/landing/components/final-cta";
import { JourneyBento } from "@/modules/roadmap/components/journey-bento";
import { phases, totalDays, totalHours } from "@/modules/roadmap/data";
import { siteConfig } from "@/shared/config/site";
import { SectionHeading } from "@/shared/ui/section-heading";
import { SectionDivider } from "@/shared/ui/divider";
import { JsonLd } from "@/shared/ui/json-ld";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Junior to Forward Deployed Engineer`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} — Junior to Forward Deployed Engineer`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    title: `${siteConfig.name} — Junior to Forward Deployed Engineer`,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
      },
      {
        "@type": "Course",
        name: `${siteConfig.name}: ${totalDays}-Day Frontend to FDE Curriculum`,
        description: siteConfig.description,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        educationalLevel: "Beginner to Advanced",
        timeRequired: `PT${totalHours}H`,
        numberOfCredits: phases.length,
        hasPart: phases.map((p) => ({
          "@type": "LearningResource",
          position: p.order,
          name: p.title,
          description: p.summary,
          url: `${siteConfig.url}/phases/${p.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <MomentumStrip />
      <section id="journey" className="container-page scroll-mt-20 py-12 sm:py-16 lg:py-24">
        <SectionHeading
          eyebrow="The Journey"
          title="Ten phases. Engineered for momentum."
          description="Filter by track, preview every capstone build, and jump straight into any phase."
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
