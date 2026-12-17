"use client";

import Link from "next/link";
import { useState } from "react";
import { Dialog } from "radix-ui";
import { Home, Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/shared/config/site";
import { BrandMark } from "@/shared/ui/brand-mark";
import { ContinueButton } from "@/modules/progress/components/continue-button";
import { NavItemIcon } from "./nav-icon";

export function MobileNavDrawer() {
  const [open, setOpen] = useState(false);

  return (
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
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-base text-ink-soft transition-colors hover:bg-pill-bg hover:text-ink"
            >
              <Home size={16} className="text-accent-text" aria-hidden />
              <span>Home</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-base text-ink-soft transition-colors hover:bg-pill-bg hover:text-ink"
              >
                <span className="text-accent-text">
                  <NavItemIcon name={item.icon} size={16} />
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto pt-6">
            <ContinueButton onClick={() => setOpen(false)} className="w-full" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
