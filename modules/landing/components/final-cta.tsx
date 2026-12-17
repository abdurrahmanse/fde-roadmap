import Link from "next/link";
import { Reveal } from "@/shared/ui/reveal";
import { ContinueButton } from "@/modules/progress/components/continue-button";

export function FinalCta() {
  return (
    <section className="container-page py-10 xs:py-12 md:py-16 lg:py-20 2xl:py-24">
      <Reveal>
        <div className="glass-strong relative overflow-hidden rounded-2xl px-5 py-10 text-center xs:px-6 xs:py-12 sm:rounded-3xl md:px-12 md:py-16 2xl:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[420px] -translate-x-1/2 rounded-full bg-indigo-500/25 blur-3xl"
          />
          <p className="font-mono text-xs tracking-widest text-accent-text uppercase">
            One day at a time
          </p>
          <h2 className="t-display text-metallic mx-auto mt-3 max-w-2xl text-balance">
            Start with Day 1. Watch the path light up.
          </h2>
          <p className="t-lead mx-auto mt-4 max-w-xl text-muted">
            Check off each practice task as you go. Your progress stays private in your browser.
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 xs:w-auto xs:flex-row sm:gap-3.5">
            <ContinueButton />
            <Link href="/progress" className="btn-secondary">
              View Progress
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
