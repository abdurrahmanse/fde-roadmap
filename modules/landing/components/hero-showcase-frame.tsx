import Image from "next/image";
import { heroContent } from "../data/content";

export function HeroShowcaseFrame() {
  const { showcase } = heroContent;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="animate-pulse-slow pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-indigo-600/25 via-violet-500/15 to-transparent blur-3xl"
      />
      <div className="glass-featured overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
        <div className="flex items-center justify-between gap-2 px-3 py-2 text-[11px] text-muted sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-indigo-400/60" />
          </div>
          <span className="truncate font-mono text-[10px] tracking-wider text-subtle uppercase sm:text-[11px]">
            {showcase.windowTitle}
          </span>
          <span className="rounded-full border border-indigo-400/30 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent-text">
            {showcase.badgeText}
          </span>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] xs:aspect-[16/10] md:aspect-[16/9] sm:rounded-[18px] 2xl:aspect-[21/10]">
          <Image
            src={showcase.imageSrc}
            alt={showcase.imageAlt}
            fill
            priority
            sizes="(min-width: 1440px) 1320px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050a]/85 via-transparent to-transparent"
          />
          <div className="absolute right-4 bottom-3.5 left-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/90 sm:right-6 sm:bottom-5 sm:left-6 sm:text-xs">
            <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono tracking-wider uppercase backdrop-blur-md">
              {showcase.routeCaption}
            </span>
            <a
              href={showcase.anchorHref}
              className="hidden rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:bg-black/75 xs:inline-block"
            >
              {showcase.anchorLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
