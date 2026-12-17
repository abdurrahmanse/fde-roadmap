import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { SpotlightCard } from "@/shared/ui/card";
import { fdeTeaserContent } from "../data/content";

export function FdeTeaser() {
  return (
    <section className="container-page py-12 xs:py-14 md:py-20 lg:py-24 2xl:py-28">
      <Reveal>
        <SpotlightCard strong className="overflow-hidden p-5 xs:p-6 md:p-10 lg:p-12">
          <div className="grid items-center gap-6 xs:gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent-text uppercase">
                {fdeTeaserContent.eyebrow}
              </p>
              <h2 className="t-display text-metallic mt-3 text-balance">
                {fdeTeaserContent.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {fdeTeaserContent.description}
              </p>
              <Link href={fdeTeaserContent.ctaHref} className="btn-secondary mt-6 w-full xs:mt-7 xs:w-auto">
                {fdeTeaserContent.ctaLabel} <ArrowRight size={15} />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src={fdeTeaserContent.imageSrc}
                alt={fdeTeaserContent.imageAlt}
                fill
                sizes="(min-width: 768px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
