"use client";

import { useRef } from "react";
import { cn } from "@/shared/lib/cn";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  strong?: boolean;
  featured?: boolean;
}

/** 3-tier minimalist glass card with mouse-tracking radial spotlight & luminous border ring. */
export function SpotlightCard({
  className,
  interactive = false,
  strong = false,
  featured = false,
  children,
  onMouseMove,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={interactive ? handleMouseMove : onMouseMove}
      className={cn(
        "group/card relative overflow-hidden rounded-2xl p-4 xs:p-5 sm:p-6",
        featured ? "glass-featured" : strong ? "glass-strong" : "glass",
        interactive &&
          "transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong",
        className,
      )}
      {...props}
    >
      {(strong || featured) && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/45 to-transparent"
        />
      )}

      {interactive && (
        <>
          {/* Soft interior spotlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{
              background:
                "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(99, 102, 241, 0.14), transparent 65%)",
            }}
          />
          {/* Pointer-tracking 1px luminous border ring */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(129, 140, 248, 0.55), transparent 65%)",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
        </>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
