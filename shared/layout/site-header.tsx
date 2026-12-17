"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog } from "radix-ui";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { BrandMark } from "@/shared/ui/brand-mark";
import { CommandMenu } from "./command-menu";
import { ThemeToggle } from "./theme-toggle";
import { ContinueButton } from "@/modules/progress/components/continue-button";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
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
            scrolled && "shadow-[0_16px_48px_rgba(0,0,0,0.45),0_0_24px_rgba(99,102,241,0.14)]",
          )}
        >
          <Link href="/" className="group flex items-center gap-2 font-semibold tracking-tight text-ink sm:gap-2.5">
            <BrandMark className="transition-transform duration-200 group-hover:scale-105" />
            <span className="hidden text-sm font-semibold tracking-tight xs:inline">{siteConfig.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center md:flex md:gap-0.5 lg:gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-sm transition-colors lg:px-4",
                    active ? "font-medium text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-indigo-400/35 bg-accent-soft"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <CommandMenu />
            <ThemeToggle />
            <ContinueButton variant="header" className="hidden sm:inline-flex" />
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="grid size-9 place-items-center rounded-full border border-line text-muted hover:bg-pill-bg hover:text-ink md:hidden"
                >
                  <Menu size={18} />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md" />
                <Dialog.Content className="glass-strong fixed top-4 right-4 bottom-4 z-[61] flex w-[min(320px,calc(100vw-2rem))] flex-col rounded-3xl p-6 animate-in fade-in-0 slide-in-from-right-6">
                  <div className="mb-8 flex items-center justify-between">
                    <Dialog.Title className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink">
                      <BrandMark size="sm" />
                      {siteConfig.name}
                    </Dialog.Title>
                    <Dialog.Close
                      aria-label="Close menu"
                      className="grid size-8 place-items-center rounded-full border border-line text-muted hover:text-ink"
                    >
                      <X size={16} />
                    </Dialog.Close>
                  </div>
                  <Dialog.Description className="sr-only">Site navigation links</Dialog.Description>
                  <nav className="flex flex-col gap-1.5">
                    <Link
                      href="/"
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-base text-ink-soft transition-colors hover:bg-pill-bg hover:text-ink"
                    >
                      Home
                    </Link>
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="rounded-xl px-4 py-3 text-base text-ink-soft transition-colors hover:bg-pill-bg hover:text-ink"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto pt-6">
                    <ContinueButton
                      onClick={() => setOpen(false)}
                      className="w-full"
                    />
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </div>
    </header>
  );
}
