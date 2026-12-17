"use client";

import { useRef } from "react";
import { cn } from "@/shared/lib/cn";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  strong?: boolean;
}

/** Minimalist glass card with a subtle mouse-tracking electric spotlight (Linear/Raycast style). */
export function SpotlightCard({
  className,
  interactive = false,
  strong = false,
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
        strong ? "glass-strong" : "glass",
        interactive &&
          "transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong",
        className,
      )}
      {...props}
    >
      {interactive && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(99, 102, 241, 0.16), transparent 65%)",
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
