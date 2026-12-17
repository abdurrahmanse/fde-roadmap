import Image from "next/image";
import { Bot, Crown, Layers, MapPin } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { fdePageCopy } from "../data/content";

export function FdeHeroVisual() {
  return (
    <Reveal delay={0.08}>
      <div className="glass-featured overflow-hidden rounded-2xl p-1.5 sm:rounded-3xl sm:p-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] xs:aspect-[16/11] sm:rounded-[20px]">
          <Image
            src={fdePageCopy.heroImage.src}
            alt={fdePageCopy.heroImage.alt}
            fill
            priority
            sizes="(min-width: 1024px) 580px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060911]/85 via-[#060911]/20 to-transparent"
          />

          <div className="glass-strong absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 px-3 py-1 font-mono text-[10px] tracking-wider text-ink uppercase sm:top-4 sm:right-4">
            <Crown size={11} className="text-accent-bright" aria-hidden />
            <span>Pro Max Archetype</span>
          </div>

          <div className="glass-strong absolute inset-x-3 bottom-3 grid grid-cols-3 gap-2 rounded-xl p-2.5 sm:inset-x-4 sm:bottom-4 sm:p-3">
            <div className="flex items-center gap-2">
              <MapPin size={13} className="shrink-0 text-accent-bright" aria-hidden />
              <div className="min-w-0">
                <p className="truncate font-mono text-[9px] text-muted uppercase">Mode</p>
                <p className="truncate text-xs font-semibold text-ink">Embedded</p>
              </div>
            </div>
            <div className="flex items-center gap-2 border-l border-line pl-2">
              <Bot size={13} className="shrink-0 text-accent-bright" aria-hidden />
              <div className="min-w-0">
                <p className="truncate font-mono text-[9px] text-muted uppercase">Stack</p>
                <p className="truncate text-xs font-semibold text-ink">Systems + AI</p>
              </div>
            </div>
            <div className="flex items-center gap-2 border-l border-line pl-2">
              <Layers size={13} className="shrink-0 text-emerald-400" aria-hidden />
              <div className="min-w-0">
                <p className="truncate font-mono text-[9px] text-muted uppercase">Horizon</p>
                <p className="truncate text-xs font-semibold text-ink">0–7 Years</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
