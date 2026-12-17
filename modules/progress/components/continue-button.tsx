"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useNextStep } from "../hooks";
import { cn } from "@/shared/lib/cn";

interface ContinueButtonProps {
  variant?: "primary" | "header";
  className?: string;
  onClick?: () => void;
}

export function ContinueButton({
  variant = "primary",
  className,
  onClick,
}: ContinueButtonProps) {
  const { href, label, shortLabel } = useNextStep();

  if (variant === "header") {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-canvas transition-transform hover:scale-[1.03] active:scale-[0.97]",
          className,
        )}
      >
        {shortLabel}
      </Link>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={cn("btn-primary", className)}>
      {label} <ArrowRight size={16} aria-hidden />
    </Link>
  );
}
