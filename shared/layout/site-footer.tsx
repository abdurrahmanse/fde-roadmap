import Link from "next/link";
import { navItems, siteConfig } from "@/shared/config/site";

export function SiteFooter() {
  return (
    <footer className="container-page mt-14 pb-8 xs:mt-16 sm:mt-20 lg:mt-24 2xl:mt-28">
      <div className="glass rounded-2xl p-5 xs:p-6 sm:rounded-3xl md:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-indigo-400 to-violet-600 text-[11px] font-bold text-white">
                F
              </span>
              <p className="text-sm font-semibold tracking-tight text-ink">{siteConfig.name}</p>
            </div>
            <p className="mt-3 text-sm text-muted">{siteConfig.tagline}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm xs:flex xs:flex-wrap xs:gap-x-7 xs:gap-y-2">
            <Link href="/" className="text-muted transition-colors hover:text-ink">
              Home
            </Link>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-muted transition-colors hover:text-ink">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-line pt-5 text-xs text-subtle sm:flex-row">
          <p>60 focused days · 10 phases · Zero fluff.</p>
          <p>Progress is stored locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
