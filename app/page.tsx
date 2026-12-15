import { Hero } from "@/modules/landing/components/hero";
import { FdeTeaser } from "@/modules/landing/components/fde-teaser";
import { FinalCta } from "@/modules/landing/components/final-cta";
import { VerticalRoadmapPath } from "@/modules/roadmap/components/vertical-roadmap-path";
import { SectionHeading } from "@/shared/ui/section-heading";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="container-page py-12 sm:py-16 lg:py-24">
        <SectionHeading
          eyebrow="The Journey"
          title="Ten phases. One luminous path."
          description="Scroll down to step through every stage — from web fundamentals to embedded customer engineering."
        />
        <VerticalRoadmapPath className="mx-auto max-w-4xl xl:max-w-5xl" />
      </section>
      <FdeTeaser />
      <FinalCta />
    </>
  );
}
