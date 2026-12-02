"use client";

import { formatCurrency, formatNumber } from "@/lib/utils";

interface TooltipEntry {
  name?: string | number;
  value?: string | number;
  color?: string;
  payload?: Record<string, unknown>;
}

interface ChartTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: TooltipEntry[];
  formatter?: (value: number) => string;
}

/** Shared custom tooltip for every Recharts surface in the app. */
export function ChartTooltip({
  active,
  label,
  payload,
  formatter = formatNumber,
}: ChartTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="min-w-[160px] rounded-lg border border-line bg-surface px-3 py-2.5 shadow-pop">
      {label !== undefined && (
        <p className="mb-1.5 text-xs font-medium text-muted">{label}</p>
      )}
      <ul className="space-y-1">
        {payload.map((entry, index) => (
          <li
            key={`${String(entry.name)}-${index}`}
            className="flex items-center justify-between gap-4 text-sm"
          >
            <span className="flex items-center gap-1.5 text-muted">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color ?? "hsl(var(--accent))" }}
                aria-hidden="true"
              />
              {entry.name}
            </span>
            <span className="font-medium tabular-nums text-ink">
              {typeof entry.value === "number" ? formatter(entry.value) : entry.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CurrencyTooltip(props: ChartTooltipProps) {
  return <ChartTooltip {...props} formatter={formatCurrency} />;
}
