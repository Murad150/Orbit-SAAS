"use client";

import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { useThemeStore, type Theme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

const options: {
  value: Theme;
  label: string;
  description: string;
  icon: LucideIcon;
  preview: string;
}[] = [
  {
    value: "light",
    label: "Light",
    description: "Bright surfaces with slate text.",
    icon: Sun,
    preview: "bg-[#f7f8fa]",
  },
  {
    value: "dark",
    label: "Dark",
    description: "Low-light surfaces for late sessions.",
    icon: Moon,
    preview: "bg-[#0b0f19]",
  },
  {
    value: "system",
    label: "System",
    description: "Match your operating system setting.",
    icon: Monitor,
    preview: "bg-gradient-to-r from-[#f7f8fa] via-[#f7f8fa] to-[#0b0f19]",
  },
];

export function AppearanceSettings() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <Card>
      <CardHeader
        title="Appearance"
        description="Pick how Orbit looks on this device."
      />
      <fieldset className="p-5">
        <legend className="sr-only">Theme</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {options.map((option) => {
            const Icon = option.icon;
            const selected = theme === option.value;
            return (
              <label
                key={option.value}
                className={cn(
                  "relative cursor-pointer rounded-xl border p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent/60",
                  selected
                    ? "border-accent bg-accent/5 ring-1 ring-accent/40"
                    : "border-line hover:bg-elevated",
                )}
              >
                <input
                  type="radio"
                  name="theme"
                  value={option.value}
                  checked={selected}
                  onChange={() => setTheme(option.value)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    "mb-3 flex h-16 items-end gap-1 rounded-lg border border-line p-2",
                    option.preview,
                  )}
                  aria-hidden="true"
                >
                  <span className="h-2 w-5 rounded-sm bg-indigo-500/70" />
                  <span className="h-2 w-3 rounded-sm bg-slate-400/60" />
                  <span className="h-2 w-4 rounded-sm bg-slate-400/40" />
                </span>
                <span className="flex items-center gap-2 text-sm font-medium text-ink">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {option.label}
                </span>
                <span className="mt-1 block text-xs text-muted">{option.description}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </Card>
  );
}
