"use client";

import { Command } from "cmdk";
import { ArrowRight, CalendarDays, Layers, Moon, Sun, Zap } from "lucide-react";
import { navItems } from "@/shared/config/site";
import { allDays, phases } from "@/modules/roadmap/data";
import { NavItemIcon } from "./nav-icon";

const itemClass =
  "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm text-ink-soft transition-colors data-[selected=true]:bg-accent-soft data-[selected=true]:text-ink";
const groupClass =
  "text-[11px] font-mono uppercase tracking-wider text-subtle [&_[cmdk-group-heading]]:px-3.5 [&_[cmdk-group-heading]]:py-2";

export function CommandActionsGroup({
  theme,
  nextLabel,
  nextHref,
  onToggleTheme,
  onSelect,
}: {
  theme: "dark" | "light";
  nextLabel: string;
  nextHref: string;
  onToggleTheme: () => void;
  onSelect: (href: string) => void;
}) {
  return (
    <Command.Group heading="Actions" className={groupClass}>
      <Command.Item
        value="Toggle dark light theme mode switch"
        onSelect={onToggleTheme}
        className={itemClass}
      >
        <span className="flex items-center gap-2">
          {theme === "dark" ? <Sun size={14} aria-hidden /> : <Moon size={14} aria-hidden />}
          Switch to {theme === "dark" ? "Light" : "Dark"} Mode
        </span>
        <span className="font-mono text-[11px] text-subtle">Theme</span>
      </Command.Item>
      <Command.Item
        value={`Next step ${nextLabel}`}
        onSelect={() => onSelect(nextHref)}
        className={itemClass}
      >
        <span className="flex items-center gap-2">
          <Zap size={14} className="text-accent-text" aria-hidden />
          {nextLabel}
        </span>
        <ArrowRight size={14} className="text-accent-text" aria-hidden />
      </Command.Item>
    </Command.Group>
  );
}

export function CommandPagesGroup({ onSelect }: { onSelect: (href: string) => void }) {
  return (
    <Command.Group heading="Pages" className={groupClass}>
      {navItems.map((n) => (
        <Command.Item key={n.href} value={n.label} onSelect={() => onSelect(n.href)} className={itemClass}>
          <span className="flex items-center gap-2">
            <span className="text-accent-text">
              <NavItemIcon name={n.icon} size={14} />
            </span>
            {n.label}
          </span>
          <ArrowRight size={14} className="text-subtle" aria-hidden />
        </Command.Item>
      ))}
    </Command.Group>
  );
}

export function CommandPhasesGroup({ onSelect }: { onSelect: (href: string) => void }) {
  return (
    <Command.Group heading="FDE Stages (01–10)" className={groupClass}>
      {phases.map((p) => (
        <Command.Item
          key={p.slug}
          value={`${p.title} ${p.level} ${p.years} ${p.skills.join(" ")}`}
          onSelect={() => onSelect(`/phases/${p.slug}`)}
          className={itemClass}
        >
          <span className="flex items-center gap-2">
            <Layers size={13} className="text-accent-text" aria-hidden />
            <span className="font-mono text-xs text-accent-text">
              {String(p.order).padStart(2, "0")}
            </span>
            {p.title}
          </span>
          <span className="font-mono text-[11px] text-subtle">
            {p.years} · {p.level}
          </span>
        </Command.Item>
      ))}
    </Command.Group>
  );
}

export function CommandDaysGroup({ onSelect }: { onSelect: (href: string) => void }) {
  return (
    <Command.Group heading="Field Milestones (01–60)" className={groupClass}>
      {allDays.map((d) => (
        <Command.Item
          key={d.day}
          value={`Milestone ${d.day} M${d.day} ${d.title} ${d.topics.join(" ")}`}
          onSelect={() => onSelect(`/phases/${d.phaseSlug}#day-${d.day}`)}
          className={itemClass}
        >
          <span className="flex items-center gap-2 truncate">
            <CalendarDays size={13} className="shrink-0 text-accent-text" aria-hidden />
            <span className="font-mono text-xs text-accent-text">
              M{String(d.day).padStart(2, "0")}
            </span>
            <span className="truncate">{d.title}</span>
          </span>
          <span className="shrink-0 font-mono text-[11px] text-subtle">{d.hours}h</span>
        </Command.Item>
      ))}
    </Command.Group>
  );
}
