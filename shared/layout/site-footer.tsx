import Link from "next/link";
import { navItems, siteConfig } from "@/shared/config/site";

export function SiteFooter() {
  return (
    <footer className="tile-parchment py-16">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <p className="t-body-strong">{siteConfig.name}</p>
            <p className="t-caption mt-2 text-fg-muted">{siteConfig.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2.5 sm:grid-cols-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="t-caption text-fg hover:underline">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="t-fine mt-12 border-t border-line pt-5 text-fg-muted">
          Designed with the Apple design language. Your progress is stored locally in this browser.
        </p>
      </div>
    </footer>
  );
}
