import Link from "next/link";
import type { Phase } from "@/modules/roadmap/types";

/** sub-nav-frosted: sticky 52px local bar beneath the global nav. */
export function PhaseSubnav({ phase }: { phase: Phase }) {
  const links = [
    { href: "#overview", label: "Overview" },
    { href: "#days", label: "Day by day" },
    { href: "#project", label: "Project" },
    { href: "#resources", label: "Resources" },
  ];
  return (
    <div className="sticky top-[44px] z-40 h-[52px] border-b border-hairline bg-canvas-parchment/80 backdrop-blur-xl">
      <div className="container-page flex h-full items-center justify-between">
        <p className="t-tagline">{phase.title}</p>
        <nav aria-label="Phase sections" className="flex items-center gap-5">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="t-caption hidden text-ink-muted-80 hover:text-ink sm:inline">
              {l.label}
            </Link>
          ))}
          <a href="#days" className="btn-primary !px-4 !py-1 !text-sm">Start</a>
        </nav>
      </div>
    </div>
  );
}
