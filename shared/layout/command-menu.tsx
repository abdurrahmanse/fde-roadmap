"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Dialog, VisuallyHidden } from "radix-ui";
import { Search } from "lucide-react";
import { useThemeStore } from "@/shared/providers/theme-store";
import { useNextStep } from "@/modules/progress/hooks";
import {
  CommandActionsGroup,
  CommandDaysGroup,
  CommandPagesGroup,
  CommandPhasesGroup,
} from "./command-menu-groups";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const nextStep = useNextStep();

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
        <button
          type="button"
          aria-label="Search roadmap"
          className="flex items-center gap-2 rounded-full border border-line bg-pill-bg px-3 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
        >
          <Search size={13} aria-hidden />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-subtle sm:inline">
            ⌘K
          </kbd>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-md animate-in fade-in-0" />
        <Dialog.Content className="glass-strong fixed top-[14%] left-1/2 z-[61] w-[min(580px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-2xl animate-in fade-in-0 zoom-in-95">
          <VisuallyHidden.Root>
            <Dialog.Title>Search the roadmap</Dialog.Title>
            <Dialog.Description>Jump directly to any page, stage, milestone, or quick action</Dialog.Description>
          </VisuallyHidden.Root>
          <Command label="Search">
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="text-subtle" aria-hidden />
              <Command.Input
                placeholder="Search stages, milestones, skills, or actions…"
                className="w-full bg-transparent py-4 text-sm text-ink outline-none placeholder:text-subtle"
              />
            </div>
            <Command.List className="max-h-96 overflow-y-auto p-2">
              <Command.Empty className="p-8 text-center text-sm text-muted">
                No matching stages, milestones, or actions.
              </Command.Empty>
              <CommandActionsGroup
                theme={theme}
                nextLabel={nextStep.label}
                nextHref={nextStep.href}
                onToggleTheme={() => {
                  toggleTheme();
                  setOpen(false);
                }}
                onSelect={go}
              />
              <CommandPagesGroup onSelect={go} />
              <CommandPhasesGroup onSelect={go} />
              <CommandDaysGroup onSelect={go} />
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
