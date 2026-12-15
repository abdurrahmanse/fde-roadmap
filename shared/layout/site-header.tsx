"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Dialog } from "radix-ui";
import { Menu, X } from "lucide-react";
import { navItems, siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { CommandMenu } from "./command-menu";

/** global-nav: 44px black bar, 12px links. */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[44px] border-b border-white/[0.08] bg-black text-white">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6">
        <Link href="/" className="text-[13px] font-semibold tracking-tight">
          {siteConfig.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn("text-[12px] tracking-[-0.12px] text-white/80 transition-colors hover:text-white", active && "text-white")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <CommandMenu />
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button type="button" aria-label="Open menu" className="lg:hidden">
                <Menu size={18} />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60" />
              <Dialog.Content className="fixed inset-0 z-[61] bg-black px-6 pt-3 text-white animate-in fade-in-0">
                <div className="flex h-[32px] items-center justify-between">
                  <Dialog.Title className="text-[13px] font-semibold">{siteConfig.name}</Dialog.Title>
                  <Dialog.Close aria-label="Close menu">
                    <X size={18} />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">Site navigation links</Dialog.Description>
                <nav className="mt-8 flex flex-col">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="t-display-md border-b border-white/10 py-3"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
