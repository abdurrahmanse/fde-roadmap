import Image from "next/image";
import Link from "next/link";
import { Tile } from "@/shared/ui/tile";
import { Reveal } from "@/shared/ui/reveal";

export function FdeTeaser() {
  return (
    <Tile tone="dark">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="t-tagline text-fg-muted">Why forward deployed?</p>
          <h2 className="t-display mt-2 text-balance">The engineer who sits next to the customer.</h2>
          <p className="t-lead mt-4 text-fg-muted">
            Forward deployed engineers turn messy real-world problems into working software, on site, with the people who use it.
          </p>
          <Link href="/fde" className="text-link mt-6 inline-block text-[17px]">What is an FDE? &rsaquo;</Link>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[18px]">
            <Image src="/images/fde.jpg" alt="Two glass islands joined by a glowing bridge" fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </Tile>
  );
}
