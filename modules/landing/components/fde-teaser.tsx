import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { SpotlightCard } from "@/shared/ui/card";

export function FdeTeaser() {
  return (
    <section className="container-page py-12 xs:py-14 md:py-20 lg:py-24 2xl:py-28">
      <Reveal>
        <SpotlightCard strong className="overflow-hidden p-5 xs:p-6 md:p-10 lg:p-12">
          <div className="grid items-center gap-6 xs:gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            <div>
              <p className="font-mono text-xs tracking-widest text-accent-text uppercase">
                The Destination
              </p>
              <h2 className="t-display text-metallic mt-3 text-balance">
                The engineer who sits next to the customer.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Forward Deployed Engineers bridge product and reality — discovering real problems,
                shipping fast in production, and owning outcomes end to end.
              </p>
              <Link href="/fde" className="btn-secondary mt-6 w-full xs:mt-7 xs:w-auto">
                What is an FDE? <ArrowRight size={15} />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
              <Image
                src="/images/fde.jpg"
                alt="Two glass islands connected by a luminous bridge"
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
