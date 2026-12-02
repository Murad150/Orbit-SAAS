"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { fetchRevenueSeries } from "@/lib/mockApi";
import { revenueRanges, type RevenuePoint, type RevenueRange } from "@/lib/mockData";
import { cn, formatCompactCurrency } from "@/lib/utils";
import { CurrencyTooltip } from "./ChartTooltip";

type LoadState = "loading" | "ready" | "error";

export function RevenueChart() {
  const [range, setRange] = useState<RevenueRange>("12m");
  const [data, setData] = useState<RevenuePoint[] | null>(null);
  const [status, setStatus] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    let active = true;
    setStatus("loading");

    fetchRevenueSeries(range)
      .then((points) => {
        if (!active) return;
        setData(points);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [range, attempt]);

  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Revenue"
        description="Recurring revenue over the selected period"
        action={
          <div
            role="group"
            aria-label="Revenue range"
            className="inline-flex rounded-lg border border-line bg-elevated p-0.5"
          >
            {revenueRanges.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRange(option.value)}
                aria-pressed={range === option.value}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  range === option.value
                    ? "bg-surface text-ink shadow-sm"
                    : "text-muted hover:text-ink",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="flex-1 px-1 pb-3 pt-5 sm:px-3">
        {status === "loading" && (
          <div className="flex h-[300px] flex-col justify-between px-4 pb-2" aria-hidden="true">
            <div className="space-y-4">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-10" />
              <Skeleton className="h-3 w-14" />
            </div>
            <div className="space-y-3">
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-2 w-4/5" />
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="flex h-[300px] flex-col items-center justify-center gap-3 text-center">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-negative/10 text-negative">
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium text-ink">Revenue data unavailable</p>
              <p className="mt-0.5 text-xs text-muted">Something went wrong while loading the chart.</p>
            </div>
            <Button variant="secondary" size="sm" onClick={retry}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Try again
            </Button>
          </div>
        )}

        {status === "ready" && data && data.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="revenue-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(var(--muted))", fontSize: 11 }}
                dy={8}
                minTickGap={28}
                interval="preserveStartEnd"
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                width={54}
                tick={{ fill: "hsl(var(--muted))", fontSize: 11 }}
                tickFormatter={(value: number) => formatCompactCurrency(value)}
              />
              <Tooltip
                content={<CurrencyTooltip />}
                cursor={{ stroke: "hsl(var(--border))", strokeWidth: 1 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                fill="url(#revenue-gradient)"
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {status === "ready" && (!data || data.length === 0) && (
          <div className="flex h-[300px] flex-col items-center justify-center gap-1 text-center">
            <p className="text-sm font-medium text-ink">No revenue in this period</p>
            <p className="text-xs text-muted">Try selecting a wider date range.</p>
          </div>
        )}
      </div>
    </Card>
  );
}
