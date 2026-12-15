import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { SpotlightCard } from "@/shared/ui/card";

export function FdeTeaser() {
  return (
    <section className="container-page py-20 md:py-28">
      <Reveal>
        <SpotlightCard strong className="overflow-hidden p-8 md:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs tracking-widest text-indigo-400 uppercase">
                The Destination
              </p>
              <h2 className="t-display text-metallic mt-3 text-balance">
                The engineer who sits next to the customer.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Forward Deployed Engineers bridge product and reality — discovering real problems,
                shipping fast in production, and owning outcomes end to end.
              </p>
              <Link href="/fde" className="btn-secondary mt-7">
                What is an FDE? <ArrowRight size={15} />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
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
