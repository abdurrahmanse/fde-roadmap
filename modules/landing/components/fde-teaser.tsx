import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Sparkles } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { SpotlightCard } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { fdeTeaserContent } from "../data/content";

export function FdeTeaser() {
  return (
    <section className="container-page py-12 xs:py-14 md:py-20 lg:py-24 2xl:py-28">
      <Reveal>
        <SpotlightCard strong className="overflow-hidden p-5 xs:p-6 md:p-10 lg:p-12">
          <div className="grid items-center gap-6 xs:gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div>
              <Badge variant="accent" icon={<Compass size={12} aria-hidden />} className="uppercase">
                {fdeTeaserContent.eyebrow}
              </Badge>
              <h2 className="t-display text-metallic mt-4 text-balance">
                {fdeTeaserContent.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {fdeTeaserContent.description}
              </p>
              <ul className="mt-5 space-y-2">
                {fdeTeaserContent.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-sm text-ink-soft">
                    <CheckCircle2 size={15} className="shrink-0 text-accent-text" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={fdeTeaserContent.ctaHref}
                className="btn-secondary mt-6 w-full xs:mt-7 xs:w-auto"
              >
                <Sparkles size={15} className="text-accent-text" aria-hidden />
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
