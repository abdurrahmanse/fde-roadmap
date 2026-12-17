import Link from "next/link";
import { Home, ShieldCheck, Sparkles } from "lucide-react";
import { navItems, siteConfig } from "@/shared/config/site";
import { BrandMark } from "@/shared/ui/brand-mark";
import { NavItemIcon } from "./nav-icon";

export function SiteFooter() {
  return (
    <footer className="container-page mt-14 pb-8 xs:mt-16 sm:mt-20 lg:mt-24 2xl:mt-28">
      <div className="glass relative overflow-hidden rounded-2xl p-5 xs:p-6 sm:rounded-3xl md:p-8 lg:p-10">
        <div aria-hidden className="hairline-glow pointer-events-none absolute inset-x-0 top-0" />
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <BrandMark size="sm" />
              <p className="text-sm font-semibold tracking-tight text-ink">{siteConfig.name}</p>
            </div>
            <p className="mt-3 text-sm text-muted">{siteConfig.tagline}</p>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm xs:flex xs:flex-wrap xs:gap-x-7 xs:gap-y-2"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
            >
              <Home size={14} className="text-accent-text" aria-hidden />
              <span>Home</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
              >
                <span className="text-accent-text">
                  <NavItemIcon name={item.icon} size={14} />
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-line pt-5 text-xs text-subtle sm:flex-row">
          <p className="inline-flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent-text" aria-hidden />
            60 milestones · 10 FDE stages · 0–7yr formula.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-accent-text" aria-hidden />
            Progress is stored privately in your browser.
          </p>
        </div>
      </div>
    </footer>
  );
}
