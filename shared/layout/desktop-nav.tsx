"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navItems } from "@/shared/config/site";
import { cn } from "@/shared/lib/cn";
import { NavItemIcon } from "./nav-icon";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden items-center md:flex md:gap-0.5 lg:gap-1">
      {navItems.map((item) => {
        const active =
          pathname === item.href ||
          pathname.startsWith(`${item.href}/`) ||
          (item.href === "/roadmap" && pathname.startsWith("/phases/"));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors lg:px-4",
              active ? "font-medium text-ink" : "text-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full border border-sky-400/35 bg-accent-soft"
              />
            )}
            <NavItemIcon name={item.icon} size={14} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
