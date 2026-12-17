import Link from "next/link";
import { ArrowRight, GitBranch, HelpCircle } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";
import { Reveal } from "@/shared/ui/reveal";
import { fdePageCopy } from "../data/content";
import { FdeFaq } from "./fde-faq";

export function FdeFaqSection() {
  return (
    <section className="container-page py-10 sm:py-14 lg:py-16">
      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <Badge
                variant="accent"
                dot
                icon={<HelpCircle size={12} aria-hidden />}
                className="mb-4 uppercase tracking-wider"
              >
                {fdePageCopy.faqSection.eyebrow}
              </Badge>
              <h2 className="t-display text-metallic text-balance">
                {fdePageCopy.faqSection.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {fdePageCopy.faqSection.description}
              </p>
            </div>

            <Link
              href="/roadmap?view=graph"
              className="group mt-6 block rounded-2xl focus-visible:outline-2 lg:mt-8"
            >
              <SpotlightCard interactive className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-sky-400/40 bg-accent-soft text-accent-text">
                      <GitBranch size={15} aria-hidden />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-ink">
                        Dependency Topology
                      </p>
                      <p className="text-xs text-muted">Inspect all 10 stage prerequisites</p>
                    </div>
                  </div>
                  <ArrowRight
                    size={15}
                    className="shrink-0 text-accent-text transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </div>
              </SpotlightCard>
            </Link>
          </div>

          <div className="lg:col-span-8">
            <FdeFaq />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
