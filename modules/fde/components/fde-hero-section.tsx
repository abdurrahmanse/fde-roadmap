import Link from "next/link";
import { ArrowRight, Blocks, Cloud, Compass, GitCompareArrows, Zap } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { Reveal } from "@/shared/ui/reveal";
import { fdeHeroHighlights, fdePageCopy, type FdeHeroHighlight } from "../data/content";
import { FdeHeroVisual } from "./fde-hero-visual";

function HighlightIcon({ icon }: { icon: FdeHeroHighlight["icon"] }) {
  switch (icon) {
    case "zap":
      return <Zap size={12} className="text-accent-text" aria-hidden />;
    case "cloud":
      return <Cloud size={12} className="text-accent-text" aria-hidden />;
    case "blocks":
      return <Blocks size={12} className="text-accent-text" aria-hidden />;
  }
}

export function FdeHeroSection() {
  return (
    <header className="container-page pt-24 pb-10 xs:pt-28 sm:pt-32 sm:pb-12 md:pt-36 lg:pb-16">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <Badge
            variant="accent"
            dot
            icon={<Compass size={12} aria-hidden />}
            className="mb-5 uppercase tracking-wider"
          >
            {fdePageCopy.eyebrow}
          </Badge>

          <h1 className="t-hero max-w-2xl text-balance">
            <span className="text-metallic">{fdePageCopy.headlineLead} </span>
            <span className="text-electric">{fdePageCopy.headlineAccent}</span>{" "}
            <span className="text-metallic">{fdePageCopy.headlineTail}</span>
          </h1>

          <p className="t-lead mt-4 max-w-xl text-pretty text-muted sm:mt-5">
            {fdePageCopy.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {fdeHeroHighlights.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-pill-bg px-3 py-1 font-mono text-[11px] text-ink-soft"
              >
                <HighlightIcon icon={item.icon} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={fdePageCopy.ctaHref} className="btn-primary">
              <span>{fdePageCopy.ctaLabel}</span>
              <ArrowRight size={15} aria-hidden />
            </Link>

            <a href="#compare" className="btn-secondary">
              <GitCompareArrows size={15} className="text-accent-text" aria-hidden />
              <span>Compare Roles</span>
            </a>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <FdeHeroVisual />
        </div>
      </div>
    </header>
  );
}
