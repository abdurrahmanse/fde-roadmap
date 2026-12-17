import Link from "next/link";
import { ArrowRight, BarChart3, Crown } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { fdeCtaCopy } from "../data/content";

export function FdeCtaBanner() {
  return (
    <section className="container-page pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pb-24">
      <Reveal>
        <SpotlightCard featured className="p-6 text-center xs:p-8 sm:p-10 lg:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <Badge
              variant="accent"
              dot
              icon={<Crown size={12} aria-hidden />}
              className="mb-4 uppercase tracking-wider"
            >
              {fdeCtaCopy.eyebrow}
            </Badge>

            <h2 className="t-display text-metallic text-balance">{fdeCtaCopy.title}</h2>
            <p className="t-lead mt-3 text-pretty text-muted">{fdeCtaCopy.description}</p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href={fdeCtaCopy.primaryHref} className="btn-primary">
                <span>{fdeCtaCopy.primaryLabel}</span>
                <ArrowRight size={15} aria-hidden />
              </Link>
              <Link href={fdeCtaCopy.secondaryHref} className="btn-secondary">
                <BarChart3 size={15} className="text-accent-text" aria-hidden />
                <span>{fdeCtaCopy.secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
