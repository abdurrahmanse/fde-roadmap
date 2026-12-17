import Link from "next/link";
import { Code2, GitBranch, Sparkles } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { Badge } from "@/shared/ui/badge";
import { ContinueButton } from "@/modules/progress/components/continue-button";
import { heroContent } from "../data/content";
import { HeroShowcaseFrame } from "./hero-showcase-frame";

function CapabilityIcon({ name }: { name: (typeof heroContent.capabilities)[number]["icon"] }) {
  switch (name) {
    case "code":
      return <Code2 size={13} className="text-accent-text" aria-hidden />;
    case "git-branch":
      return <GitBranch size={13} className="text-accent-text" aria-hidden />;
    case "sparkles":
      return <Sparkles size={13} className="text-accent-text" aria-hidden />;
  }
}

export function Hero() {
  return (
    <section className="container-page pt-24 pb-12 xs:pt-28 xs:pb-14 md:pt-36 md:pb-20 xl:pt-40 xl:pb-24">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <Badge
            variant="accent"
            dot
            icon={<Sparkles size={12} aria-hidden />}
            className="mb-5 px-3 py-1 text-[10px] uppercase tracking-wider xs:px-3.5 xs:py-1.5 xs:text-[11px] sm:mb-6 sm:px-4 sm:text-xs"
          >
            {heroContent.eyebrow}
          </Badge>

          <h1 className="t-hero text-metallic text-balance">
            {heroContent.headlineLead}{" "}
            <span className="text-electric">{heroContent.headlineAccent}</span>{" "}
            {heroContent.headlineTail}
          </h1>

          <p className="t-lead mt-5 max-w-xl text-pretty text-muted sm:mt-6">
            {heroContent.description}
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 xs:w-auto xs:flex-row xs:items-center sm:mt-9 sm:gap-3.5 lg:justify-start">
            <ContinueButton />
            <Link href={heroContent.secondaryCta.href} className="btn-secondary">
              <GitBranch size={16} aria-hidden /> {heroContent.secondaryCta.label}
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {heroContent.capabilities.map((cap) => (
              <li key={cap.label}>
                <Badge variant="neutral" icon={<CapabilityIcon name={cap.icon} />}>
                  {cap.label}
                </Badge>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12} y={24} className="lg:col-span-5">
          <HeroShowcaseFrame />
        </Reveal>
      </div>
    </section>
  );
}
