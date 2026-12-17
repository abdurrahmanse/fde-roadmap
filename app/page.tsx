import { Hero } from "@/modules/landing/components/hero";
import { MomentumStrip } from "@/modules/landing/components/momentum-strip";
import { FdeTeaser } from "@/modules/landing/components/fde-teaser";
import { FinalCta } from "@/modules/landing/components/final-cta";
import { JourneyBento } from "@/modules/roadmap/components/journey-bento";
import { SectionHeading } from "@/shared/ui/section-heading";
import { SectionDivider } from "@/shared/ui/divider";

export default function HomePage() {
  return (
    <>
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
