import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { phases, totalDays } from "@/modules/roadmap/data";

export function Hero() {
  return (
    <section className="container-page pt-32 pb-20 md:pt-44 md:pb-28">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium tracking-wider text-indigo-300 uppercase">
          <span className="size-1.5 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
          {totalDays} Days · {phases.length} Phases · Junior to FDE
        </div>

        <h1 className="t-hero text-metallic text-balance">
          Become a{" "}
          <span className="text-electric">Forward Deployed</span>{" "}
          Frontend Engineer.
        </h1>

        <p className="t-lead mt-6 max-w-2xl text-pretty text-muted">
          A focused, day-by-day path from junior developer to shipping production frontend systems
          side by side with customers.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/phases/web-foundations" className="btn-primary">
            Start Day 1 <ArrowRight size={16} />
          </Link>
          <Link href="/roadmap" className="btn-secondary">
            <Compass size={16} /> View Dependency Graph
          </Link>
        </div>
      </Reveal>

      <Reveal delay={0.14} y={32} className="mt-16 md:mt-20">
        <div className="relative mx-auto max-w-5xl">
          {/* Subtle electric back-glow behind the showcase frame */}
          <div
            aria-hidden
            className="animate-pulse-slow pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-indigo-600/25 via-violet-500/15 to-transparent blur-3xl"
          />
          <div className="glass-strong overflow-hidden rounded-3xl p-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
              <Image
                src="/images/hero.jpg"
                alt="Luminous frosted glass staircase rising into light"
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050a]/85 via-transparent to-transparent"
              />
              <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/80">
                <span className="font-mono tracking-wider uppercase">
                  01 Web Foundations → 10 The FDE Craft
                </span>
                <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono backdrop-blur-md">
                  Scroll to trace the path ↓
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
