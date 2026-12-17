"use client";

import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { SpotlightCard } from "@/shared/ui/card";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-page flex min-h-[75dvh] items-center justify-center pt-24 pb-16">
      <SpotlightCard featured className="w-full max-w-xl p-6 text-center xs:p-8 sm:p-10">
        <Badge
          variant="accent"
          dot
          icon={<AlertTriangle size={12} aria-hidden />}
          className="mb-4 uppercase tracking-wider"
        >
          Runtime Recovery
        </Badge>
        <h1 className="t-display text-metallic text-balance">Something hit an unexpected edge.</h1>
        <p className="t-lead mt-3 text-pretty text-muted">
          Reload this route cleanly or jump back to the overview.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">
            <RotateCcw size={15} aria-hidden />
            <span>Try again</span>
          </button>
          <Link href="/" className="btn-secondary">
            <Home size={14} className="text-accent-text" aria-hidden />
            <span>Home</span>
          </Link>
        </div>
      </SpotlightCard>
    </section>
  );
}
