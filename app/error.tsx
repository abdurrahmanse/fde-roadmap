"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-page flex min-h-[75dvh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-mono text-xs tracking-widest text-accent-text uppercase">Error</p>
      <h1 className="t-hero text-metallic mt-3">Something went wrong.</h1>
      <p className="t-lead mt-4 max-w-md text-muted">
        An unexpected error occurred. Try reloading this view.
      </p>
      <button type="button" onClick={reset} className="btn-primary mt-8">
        Try again
      </button>
    </section>
  );
}
