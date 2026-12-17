import Image from "next/image";
import Link from "next/link";
import { Compass } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { ContinueButton } from "@/modules/progress/components/continue-button";
import { phases, totalDays } from "@/modules/roadmap/data";

export function Hero() {
  return (
    <section className="container-page pt-24 pb-14 xs:pt-28 xs:pb-16 md:pt-36 md:pb-24 xl:pt-44 xl:pb-28">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center 2xl:max-w-5xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-accent-soft px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-accent-text uppercase sm:mb-6 sm:px-4 sm:text-xs">
          <span className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_10px_#818cf8]" />
          {totalDays} Days · {phases.length} Phases · Junior to FDE
        </div>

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
        <div className="relative mx-auto max-w-5xl 2xl:max-w-6xl">
          {/* Subtle electric back-glow behind the showcase frame */}
          <div
            aria-hidden
            className="animate-pulse-slow pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-indigo-600/25 via-violet-500/15 to-transparent blur-3xl"
          />
          <div className="glass-strong overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] xs:aspect-[16/10] md:aspect-[16/9] sm:rounded-[20px]">
              <Image
                src="/images/hero.jpg"
                alt="Luminous frosted glass staircase rising into light"
                fill
                priority
                sizes="(min-width: 1536px) 1152px, (min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050a]/85 via-transparent to-transparent"
              />
              <div className="absolute right-4 bottom-3.5 left-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/85 sm:right-6 sm:bottom-5 sm:left-6 sm:text-xs">
                <span className="font-mono tracking-wider uppercase">
                  01 Web Foundations → 10 The FDE Craft
                </span>
                <a
                  href="#journey"
                  className="hidden rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono backdrop-blur-md transition-colors hover:bg-black/70 xs:inline-block"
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
