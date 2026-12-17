import Link from "next/link";
import { Compass } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { Badge } from "@/shared/ui/badge";
import { ContinueButton } from "@/modules/progress/components/continue-button";
import { heroContent } from "../data/content";
import { HeroShowcaseFrame } from "./hero-showcase-frame";

export function Hero() {
  return (
    <section className="container-page pt-24 pb-14 xs:pt-28 xs:pb-16 md:pt-36 md:pb-24 xl:pt-44 xl:pb-28">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center 2xl:max-w-5xl">
        <Badge
          variant="accent"
          dot
          className="mb-5 px-3 py-1 text-[10px] uppercase tracking-wider xs:px-3.5 xs:py-1.5 xs:text-[11px] sm:mb-6 sm:px-4 sm:text-xs"
        >
          {heroContent.eyebrow}
        </Badge>

        <h1 className="t-hero text-metallic text-balance">
          {heroContent.headlineLead}{" "}
          <span className="text-electric">{heroContent.headlineAccent}</span>{" "}
          {heroContent.headlineTail}
        </h1>

        <p className="t-lead mt-5 max-w-2xl text-pretty text-muted sm:mt-6">
          {heroContent.description}
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 xs:w-auto xs:flex-row xs:items-center sm:mt-9 sm:gap-3.5">
          <ContinueButton />
          <Link href={heroContent.secondaryCta.href} className="btn-secondary">
            <Compass size={16} /> {heroContent.secondaryCta.label}
          </Link>
        </div>
      </Reveal>

      <Reveal delay={0.14} y={32} className="mt-12 sm:mt-16 xl:mt-20">
        <HeroShowcaseFrame />
      </Reveal>
    </section>
  );
}
