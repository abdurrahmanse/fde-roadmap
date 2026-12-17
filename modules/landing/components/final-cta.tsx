import Link from "next/link";
import { BarChart3, ShieldCheck, Sparkles, Trophy, Zap } from "lucide-react";
import { Reveal } from "@/shared/ui/reveal";
import { Badge } from "@/shared/ui/badge";
import { ContinueButton } from "@/modules/progress/components/continue-button";
import { finalCtaContent } from "../data/content";

function TrustIcon({ name }: { name: (typeof finalCtaContent.trustPoints)[number]["icon"] }) {
  switch (name) {
    case "shield":
      return <ShieldCheck size={13} className="text-accent-text" aria-hidden />;
    case "zap":
      return <Zap size={13} className="text-accent-text" aria-hidden />;
    case "trophy":
      return <Trophy size={13} className="text-accent-text" aria-hidden />;
  }
}

export function FinalCta() {
  return (
    <section className="container-page py-10 xs:py-12 md:py-16 lg:py-20 2xl:py-24">
      <Reveal>
        <div className="glass-featured relative overflow-hidden rounded-2xl px-5 py-10 text-center xs:px-6 xs:py-12 sm:rounded-3xl md:px-12 md:py-16 2xl:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[420px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl"
          />
          <Badge variant="accent" icon={<Sparkles size={12} aria-hidden />} className="uppercase">
            {finalCtaContent.eyebrow}
          </Badge>
          <h2 className="t-display text-metallic mx-auto mt-4 max-w-2xl text-balance">
            {finalCtaContent.title}
          </h2>
          <p className="t-lead mx-auto mt-4 max-w-xl text-muted">
            {finalCtaContent.description}
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 xs:w-auto xs:flex-row sm:gap-3.5">
            <ContinueButton />
            <Link href={finalCtaContent.secondaryHref} className="btn-secondary">
              <BarChart3 size={16} aria-hidden /> {finalCtaContent.secondaryLabel}
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-3 text-xs text-muted">
            {finalCtaContent.trustPoints.map((t) => (
              <li key={t.label} className="inline-flex items-center gap-1.5">
                <TrustIcon name={t.icon} />
                <span>{t.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
