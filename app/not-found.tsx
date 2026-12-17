import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[75dvh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-mono text-xs tracking-widest text-accent-text uppercase">404</p>
      <h1 className="t-hero text-metallic mt-3 text-balance">This page took a different path.</h1>
      <p className="t-lead mt-4 max-w-md text-muted">Let&apos;s get you back on the roadmap.</p>
      <Link href="/roadmap" className="btn-primary mt-8">
        Open the roadmap <ArrowRight size={16} />
      </Link>
    </section>
  );
}
