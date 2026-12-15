"use client";

import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/shared/providers/theme-store";
import { useMounted } from "@/shared/lib/use-mounted";

export function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const mounted = useMounted();
  const isDark = !mounted || theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-pill-bg text-muted transition-all hover:border-line-strong hover:text-ink active:scale-95"
    >
      {isDark ? <Sun size={15} aria-hidden /> : <Moon size={15} aria-hidden />}
    </button>
  );
}
