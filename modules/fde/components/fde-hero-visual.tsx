import Image from "next/image";
import { Reveal } from "@/shared/ui/reveal";
import { fdePageCopy } from "../data/content";

export function FdeHeroVisual() {
  return (
    <Reveal>
      <div className="glass-strong overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] xs:aspect-[16/10] md:aspect-[16/9] sm:rounded-[20px] 2xl:aspect-[21/10]">
          <Image
            src={fdePageCopy.heroImage.src}
            alt={fdePageCopy.heroImage.alt}
            fill
            priority
            sizes="(min-width: 1440px) 1320px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050a]/75 via-transparent to-transparent"
          />
        </div>
      </div>
    </Reveal>
  );
}
