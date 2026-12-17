"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { BrandMark } from "@/shared/ui/brand-mark";
import { ContinueButton } from "@/modules/progress/components/continue-button";
import { CommandMenu } from "./command-menu";
import { DesktopNav } from "./desktop-nav";
import { MobileNavDrawer } from "./mobile-nav-drawer";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 z-50 sm:top-4">
      <div className="container-page">
        <div
          className={cn(
            "glass-strong flex h-12 items-center justify-between gap-2 rounded-full px-2.5 pl-3 transition-shadow duration-300 xs:h-13 xs:gap-3 sm:h-14 sm:px-3 sm:pl-4 lg:px-4 2xl:h-15",
            scrolled &&
              "shadow-[0_12px_32px_rgba(15,23,42,0.12),0_0_20px_rgba(37,99,235,0.1)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.45),0_0_24px_rgba(56,189,248,0.14)]",
          )}
        >
          <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight text-ink sm:gap-2.5">
            <BrandMark className="transition-transform duration-200 group-hover:scale-105" />
            <span className="hidden text-sm font-semibold tracking-tight xs:inline">{siteConfig.name}</span>
          </Link>

          <DesktopNav />

          <div className="flex items-center gap-2">
            <CommandMenu />
            <ThemeToggle />
            <ContinueButton variant="header" className="hidden sm:inline-flex" />
            <MobileNavDrawer />
          </div>
        </div>
      </div>
    </header>
  );
}
