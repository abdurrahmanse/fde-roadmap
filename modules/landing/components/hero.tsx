import Image from "next/image";
import Link from "next/link";
import { Compass } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { Badge } from "@/shared/ui/badge";
import { ContinueButton } from "@/modules/progress/components/continue-button";
import { phases, totalDays } from "@/modules/roadmap/data";

export function Hero() {
  return (
    <section className="container-page pt-24 pb-14 xs:pt-28 xs:pb-16 md:pt-36 md:pb-24 xl:pt-44 xl:pb-28">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center 2xl:max-w-5xl">
        <Badge
          variant="accent"
          dot
          className="mb-5 px-3 py-1 text-[10px] uppercase tracking-wider xs:px-3.5 xs:py-1.5 xs:text-[11px] sm:mb-6 sm:px-4 sm:text-xs"
        >
          {totalDays} Days · {phases.length} Phases · Junior to FDE
        </Badge>

        <h1 className="t-hero text-metallic text-balance">
          Become a{" "}
          <span className="text-electric">Forward Deployed</span>{" "}
          Frontend Engineer.
        </h1>

        <p className="t-lead mt-5 max-w-2xl text-pretty text-muted sm:mt-6">
          A focused, day-by-day path from junior developer to shipping production frontend systems
          side by side with customers.
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 xs:w-auto xs:flex-row xs:items-center sm:mt-9 sm:gap-3.5">
          <ContinueButton />
          <Link href="/roadmap?view=graph" className="btn-secondary">
            <Compass size={16} /> View Dependency Graph
          </Link>
        </div>
      </Reveal>

      <Reveal delay={0.14} y={32} className="mt-12 sm:mt-16 xl:mt-20">
        <div className="relative">
          {/* Subtle electric back-glow behind the showcase frame */}
          <div
            aria-hidden
            className="animate-pulse-slow pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-indigo-600/25 via-violet-500/15 to-transparent blur-3xl"
          />
          <div className="glass-featured overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
            {/* Minimalist showcase top window bar */}
            <div className="flex items-center justify-between gap-2 px-3 py-2 text-[11px] text-muted sm:px-4 sm:py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden>
                <span className="size-2 rounded-full bg-white/20" />
                <span className="size-2 rounded-full bg-white/15" />
                <span className="size-2 rounded-full bg-indigo-400/60" />
              </div>
              <span className="truncate font-mono text-[10px] tracking-wider text-subtle uppercase sm:text-[11px]">
                fde-roadmap · interactive-curriculum
              </span>
              <span className="rounded-full border border-indigo-400/30 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent-text">
                {totalDays}d
              </span>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] xs:aspect-[16/10] md:aspect-[16/9] sm:rounded-[18px] 2xl:aspect-[21/10]">
              <Image
                src="/images/hero.jpg"
                alt="Luminous frosted glass staircase rising into light"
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
                  01 Web Foundations → 10 The FDE Craft
                </span>
                <a
                  href="#journey"
                  className="hidden rounded-full border border-white/20 bg-black/55 px-3 py-1 font-mono backdrop-blur-md transition-colors hover:border-indigo-400/50 hover:bg-black/75 xs:inline-block"
                >
                  Explore 10 Phases ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
