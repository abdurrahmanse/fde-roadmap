import { Hero } from "@/modules/landing/components/hero";
import { FdeTeaser } from "@/modules/landing/components/fde-teaser";
import { FinalCta } from "@/modules/landing/components/final-cta";
import { JourneyBento } from "@/modules/roadmap/components/journey-bento";
import { SectionHeading } from "@/shared/ui/section-heading";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="container-page py-12 sm:py-16 lg:py-24">
        <SectionHeading
          eyebrow="The Journey"
          title="Ten phases. Engineered for momentum."
          description="Filter by track, preview every capstone build, and jump straight into any phase."
        />
        <JourneyBento />
      </section>
      <FdeTeaser />
      <FinalCta />
    </>
  );
}
