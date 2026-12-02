import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "accent" | "positive" | "warning" | "negative";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-elevated text-muted ring-line",
  accent: "bg-accent/10 text-accent ring-accent/25",
  positive: "bg-positive/10 text-positive ring-positive/25",
  warning: "bg-warning/10 text-warning ring-warning/25",
  negative: "bg-negative/10 text-negative ring-negative/25",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
