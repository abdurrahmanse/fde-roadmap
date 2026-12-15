"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Dialog } from "radix-ui";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { CommandMenu } from "./command-menu";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <div className="container-page">
        <div className="glass-strong flex h-14 items-center justify-between gap-4 rounded-full px-3 pl-4">
          <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight text-white">
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-400 to-violet-600 text-xs font-bold text-white shadow-[0_0_16px_rgba(99,102,241,0.55)] transition-transform duration-200 group-hover:scale-105">
              F
            </span>
            <span className="text-sm font-semibold tracking-tight">{siteConfig.name}</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-sm transition-colors",
                    active ? "text-white" : "text-muted hover:text-white",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-indigo-400/30 bg-indigo-500/15"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <CommandMenu />
            <Link
              href="/phases/web-foundations"
              className="hidden rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-black transition-transform hover:scale-[1.03] active:scale-[0.97] sm:inline-flex"
            >
              Start Day 1
            </Link>
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="grid size-9 place-items-center rounded-full border border-white/10 text-white/80 hover:bg-white/5 hover:text-white md:hidden"
                >
                  <Menu size={18} />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md" />
                <Dialog.Content className="glass-strong fixed top-4 right-4 bottom-4 z-[61] flex w-[min(320px,calc(100vw-2rem))] flex-col rounded-3xl p-6 animate-in fade-in-0 slide-in-from-right-6">
                  <div className="mb-8 flex items-center justify-between">
                    <Dialog.Title className="text-sm font-semibold tracking-tight text-white">
                      {siteConfig.name}
                    </Dialog.Title>
                    <Dialog.Close
                      aria-label="Close menu"
                      className="grid size-8 place-items-center rounded-full border border-white/10 text-muted hover:text-white"
                    >
                      <X size={16} />
                    </Dialog.Close>
                  </div>
                  <Dialog.Description className="sr-only">Site navigation links</Dialog.Description>
                  <nav className="flex flex-col gap-1.5">
                    <Link
                      href="/"
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-base text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      Home
                    </Link>
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="rounded-xl px-4 py-3 text-base text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto pt-6">
                    <Link
                      href="/phases/web-foundations"
                      onClick={() => setOpen(false)}
                      className="btn-primary w-full"
                    >
                      Start Day 1
                    </Link>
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
