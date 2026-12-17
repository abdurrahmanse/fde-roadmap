"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Dialog, VisuallyHidden } from "radix-ui";
import { ArrowRight, Moon, Search, Sun } from "lucide-react";
import { navItems } from "@/shared/config/site";
import { allDays, phases } from "@/modules/roadmap/data";
import { useThemeStore } from "@/shared/providers/theme-store";
import { useNextStep } from "@/modules/progress/hooks";

const itemClass =
  "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm text-ink-soft transition-colors data-[selected=true]:bg-accent-soft data-[selected=true]:text-ink";
const groupClass =
  "text-[11px] font-mono uppercase tracking-wider text-subtle [&_[cmdk-group-heading]]:px-3.5 [&_[cmdk-group-heading]]:py-2";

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
            <Dialog.Description>Jump directly to any page, phase, day, or quick action</Dialog.Description>
          </VisuallyHidden.Root>
          <Command label="Search">
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="text-subtle" aria-hidden />
              <Command.Input
                placeholder="Search phases, days, skills, or actions…"
                className="w-full bg-transparent py-4 text-sm text-ink outline-none placeholder:text-subtle"
              />
            </div>
            <Command.List className="max-h-96 overflow-y-auto p-2">
              <Command.Empty className="p-8 text-center text-sm text-muted">
                No matching phases, days, or actions.
              </Command.Empty>
              <Command.Group heading="Actions" className={groupClass}>
                <Command.Item
                  value="Toggle dark light theme mode switch"
                  onSelect={() => {
                    toggleTheme();
                    setOpen(false);
                  }}
                  className={itemClass}
                >
                  <span className="flex items-center gap-2">
                    {theme === "dark" ? <Sun size={14} aria-hidden /> : <Moon size={14} aria-hidden />}
                    Switch to {theme === "dark" ? "Light" : "Dark"} Mode
                  </span>
                  <span className="font-mono text-[11px] text-subtle">Theme</span>
                </Command.Item>
                <Command.Item
                  value={`Next step ${nextStep.label}`}
                  onSelect={() => go(nextStep.href)}
                  className={itemClass}
                >
                  <span>{nextStep.label}</span>
                  <ArrowRight size={14} className="text-accent-text" aria-hidden />
                </Command.Item>
              </Command.Group>
              <Command.Group heading="Pages" className={groupClass}>
                {navItems.map((n) => (
                  <Command.Item key={n.href} value={n.label} onSelect={() => go(n.href)} className={itemClass}>
                    <span>{n.label}</span>
                    <ArrowRight size={14} className="text-subtle" aria-hidden />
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
                    <span>
                      <span className="mr-2 font-mono text-xs text-accent-text">
                        {String(p.order).padStart(2, "0")}
                      </span>
                      {p.title}
                    </span>
                    <span className="font-mono text-[11px] text-subtle">
                      Days {p.startDay}–{p.endDay}
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Days (01–60)" className={groupClass}>
                {allDays.map((d) => (
                  <Command.Item
                    key={d.day}
                    value={`Day ${d.day} ${d.title} ${d.topics.join(" ")}`}
                    onSelect={() => go(`/phases/${d.phaseSlug}#day-${d.day}`)}
                    className={itemClass}
                  >
                    <span className="truncate">
                      <span className="mr-2 font-mono text-xs text-accent-text">
                        D{String(d.day).padStart(2, "0")}
                      </span>
                      {d.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-subtle">{d.hours}h</span>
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
