import Link from "next/link";
import { ArrowRight, Compass, Home } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[75dvh] items-center justify-center pt-24 pb-16">
      <SpotlightCard featured className="w-full max-w-xl p-6 text-center xs:p-8 sm:p-10">
        <Badge
          variant="accent"
          dot
          icon={<Compass size={12} aria-hidden />}
          className="mb-4 uppercase tracking-wider"
        >
          404 · Route Not Found
        </Badge>
        <h1 className="t-display text-metallic text-balance">This path isn&apos;t on the map.</h1>
        <p className="t-lead mt-3 text-pretty text-muted">
          Jump back to the 10-stage 0–7 Year FDE Blueprint or return home.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/roadmap" className="btn-primary">
            <span>Open Blueprint</span>
            <ArrowRight size={15} aria-hidden />
          </Link>
          <Link href="/" className="btn-secondary">
            <Home size={14} className="text-accent-text" aria-hidden />
            <span>Home</span>
          </Link>
        </div>
      </SpotlightCard>
    </section>
  );
}
