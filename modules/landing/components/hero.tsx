import Image from "next/image";
import Link from "next/link";
import { Tile } from "@/shared/ui/tile";
import { Reveal } from "@/shared/ui/reveal";
import { totalDays } from "@/modules/roadmap/data";

export function Hero() {
  return (
    <Tile tone="black" className="pt-20 pb-0 text-center">
      <Reveal>
        <p className="t-tagline text-fg-muted">The Frontend → Forward Deployed Engineer path</p>
        <h1 className="t-hero mx-auto mt-3 max-w-4xl text-balance">
          From junior developer to forward deployed engineer.
        </h1>
        <p className="t-lead mx-auto mt-5 max-w-2xl text-fg-muted">
          {totalDays} focused days. Ten phases. One clear path through the skills that make a frontend engineer
          indispensable in the field.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/roadmap" className="btn-primary">Explore the roadmap</Link>
          <Link href="/timeline" className="btn-secondary">Start day 1</Link>
        </div>
      </Reveal>
      <Reveal delay={0.15} y={40}>
        <div className="relative mx-auto mt-16 aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-t-[18px]">
          <Image src="/images/hero.jpg" alt="A glowing staircase of glass tiles rising into light" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
        </div>
      </Reveal>
    </Tile>
  );
}
