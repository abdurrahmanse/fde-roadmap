import Image from "next/image";
import { Layers, Rocket } from "lucide-react";
import { heroContent } from "../data/content";

export function HeroShowcaseFrame() {
  const { showcase } = heroContent;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="animate-pulse-slow pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/25 via-cyan-500/15 to-transparent blur-3xl"
      />
      <div className="glass-featured overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
        <div className="flex items-center justify-between gap-2 px-3 py-2 text-[11px] text-muted sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-sky-400/70" />
          </div>
          <span className="truncate font-mono text-[10px] tracking-wider text-subtle uppercase sm:text-[11px]">
            {showcase.windowTitle}
          </span>
          <span className="rounded-full border border-sky-400/30 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent-text">
            {showcase.badgeText}
          </span>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] sm:aspect-[16/10] sm:rounded-[18px] lg:aspect-[5/4]">
          <Image
            src={showcase.imageSrc}
            alt={showcase.imageAlt}
            fill
            priority
            sizes="(min-width: 1440px) 560px, (min-width: 1024px) 480px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060911]/90 via-transparent to-transparent"
          />

          {/* Top-left floating icon pill */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2 sm:top-4 sm:left-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur-md">
              <Layers size={12} className="text-sky-300" aria-hidden /> 10 Phases
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur-md">
              <Rocket size={12} className="text-cyan-300" aria-hidden /> FDE Ready
            </span>
          </div>

          <div className="absolute right-3.5 bottom-3.5 left-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/90 sm:right-4 sm:bottom-4 sm:left-4">
            <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] tracking-wider uppercase backdrop-blur-md">
              {showcase.routeCaption}
            </span>
            <a
              href={showcase.anchorHref}
              className="hidden rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-[10px] backdrop-blur-md transition-colors hover:border-sky-400/50 hover:bg-black/80 xs:inline-block"
            >
              {showcase.anchorLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
