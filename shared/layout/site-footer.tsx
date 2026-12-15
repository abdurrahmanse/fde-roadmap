import Link from "next/link";
import { navItems, siteConfig } from "@/shared/config/site";

export function SiteFooter() {
  return (
    <footer className="container-page mt-28 pb-12">
      <div className="glass rounded-3xl p-8 md:p-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-indigo-400 to-violet-600 text-[11px] font-bold text-white">
                F
              </span>
              <p className="text-sm font-semibold tracking-tight text-white">{siteConfig.name}</p>
            </div>
            <p className="mt-3 text-sm text-muted">{siteConfig.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-sm">
            <Link href="/" className="text-muted transition-colors hover:text-white">
              Home
            </Link>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-muted transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-5 text-xs text-subtle sm:flex-row">
          <p>60 focused days · 10 phases · Zero fluff.</p>
          <p>Progress is stored locally in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
