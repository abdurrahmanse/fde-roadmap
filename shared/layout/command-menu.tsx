"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Dialog, VisuallyHidden } from "radix-ui";
import { Search } from "lucide-react";
import { navItems } from "@/shared/config/site";
import { phases } from "@/modules/roadmap/data";

const itemClass =
  "cursor-pointer rounded-[8px] px-3 py-2 text-[15px] text-ink data-[selected=true]:bg-canvas-parchment";
const groupClass =
  "text-xs text-ink-muted-48 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" aria-label="Search" className="flex items-center gap-1.5 text-[12px] text-white hover:text-surface-chip-translucent">
          <Search size={13} aria-hidden />
          <span className="hidden sm:inline">Search</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-[16%] left-1/2 z-[61] w-[min(560px,92vw)] -translate-x-1/2 overflow-hidden rounded-[18px] bg-white text-ink animate-in fade-in-0 zoom-in-95">
          <VisuallyHidden.Root>
            <Dialog.Title>Search the roadmap</Dialog.Title>
            <Dialog.Description>Jump to any page or phase</Dialog.Description>
          </VisuallyHidden.Root>
          <Command label="Search">
            <Command.Input
              placeholder="Search pages and phases"
              className="w-full border-b border-hairline bg-transparent px-5 py-4 text-[17px] outline-none placeholder:text-ink-muted-48"
            />
            <Command.List className="max-h-80 overflow-y-auto p-2">
              <Command.Empty className="p-6 text-center text-sm text-ink-muted-48">No results.</Command.Empty>
              <Command.Group heading="Pages" className={groupClass}>
                {navItems.map((n) => (
                  <Command.Item key={n.href} value={n.label} onSelect={() => go(n.href)} className={itemClass}>
                    {n.label}
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Phases" className={groupClass}>
                {phases.map((p) => (
                  <Command.Item
                    key={p.slug}
                    value={`${p.title} ${p.skills.join(" ")}`}
                    onSelect={() => go(`/phases/${p.slug}`)}
                    className={itemClass}
                  >
                    {String(p.order).padStart(2, "0")} · {p.title}
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
