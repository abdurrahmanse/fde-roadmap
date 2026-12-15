import Link from "next/link";
import { Tile } from "@/shared/ui/tile";
import { Reveal } from "@/shared/ui/reveal";

export function FinalCta() {
  return (
    <Tile tone="light" className="text-center">
      <Reveal>
        <h2 className="t-display mx-auto max-w-2xl text-balance">One day at a time. Start with day 1.</h2>
        <p className="t-lead mt-4 text-fg-muted">Track your progress, check off days and watch the graph fill in.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/timeline" className="btn-primary">Begin the journey</Link>
          <Link href="/progress" className="btn-secondary">View progress</Link>
        </div>
      </Reveal>
    </Tile>
  );
}
