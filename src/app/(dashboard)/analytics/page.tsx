"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertCircle, RefreshCw } from "lucide-react";
import { CurrencyTooltip, ChartTooltip } from "@/components/dashboard/ChartTooltip";
import { PlanDonut } from "@/components/dashboard/PlanDonut";
import { StatCard, StatCardSkeleton } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { fetchAnalytics, type AnalyticsData } from "@/lib/mockApi";
import { revenueRanges, type RevenueRange } from "@/lib/mockData";
import { cn, formatCompactCurrency, formatNumber } from "@/lib/utils";

type LoadState = "loading" | "ready" | "error";

export default function AnalyticsPage() {
  const [range, setRange] = useState<RevenueRange>("12m");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [status, setStatus] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setStatus("loading");

    fetchAnalytics(range)
      .then((result) => {
        if (!active) return;
        setData(result);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [range, attempt]);

  const loading = status === "loading" && !data;
  const rangeLabel = range === "12m" ? "last 12 months" : range === "30d" ? "last 30 days" : "last 7 days";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Analytics</h1>
          <p className="mt-1 text-sm text-muted">
            Revenue and growth signals for the {rangeLabel}.
          </p>
        </div>
        <div
          role="group"
          aria-label="Analytics range"
          className="inline-flex self-start rounded-lg border border-line bg-elevated p-0.5"
        >
          {revenueRanges.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRange(option.value)}
              aria-pressed={range === option.value}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                range === option.value
                  ? "bg-surface text-ink shadow-sm"
                  : "text-muted hover:text-ink",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {status === "error" ? (
        <Card className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-negative/10 text-negative">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Analytics are unavailable</p>
            <p className="mt-1 text-sm text-muted">Something went wrong while loading this report.</p>
          </div>
          <Button size="sm" variant="secondary" onClick={() => setAttempt((value) => value + 1)}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Try again
          </Button>
        </Card>
      ) : (
        <>
          <section aria-label="Analytics summary">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {loading || !data
                ? Array.from({ length: 4 }).map((_, index) => (
                    <StatCardSkeleton key={index} />
                  ))
                : data.kpis.map((stat) => <StatCard key={stat.key} stat={stat} />)}
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader
                title="Revenue trend"
                description="Billed revenue for the selected range"
              />
              <div className="px-1 pb-4 pt-5 sm:px-3">
                {loading ? (
                  <Skeleton className="mx-4 h-[300px]" />
                ) : data && data.revenue.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data.revenue} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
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
                        cursor={{ fill: "hsl(var(--elevated))", opacity: 0.4 }}
                      />
                      <Bar
                        dataKey="revenue"
                        name="Revenue"
                        fill="hsl(var(--accent))"
                        radius={[4, 4, 0, 0]}
                        maxBarSize={44}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="py-24 text-center text-sm text-muted">
                    No revenue recorded for this range.
                  </p>
                )}
              </div>
            </Card>

            <PlanDonut data={data?.plans ?? null} loading={loading} />
          </div>

          <Card>
            <CardHeader
              title="Signups vs. churn"
              description="Monthly acquisition against cancellations"
            />
            <div className="px-1 pb-4 pt-5 sm:px-3">
              {loading ? (
                <Skeleton className="mx-4 h-[280px]" />
              ) : (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart
                    data={data?.performance ?? []}
                    margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
                    barGap={4}
                  >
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
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      width={44}
                      tick={{ fill: "hsl(var(--muted))", fontSize: 11 }}
                      tickFormatter={(value: number) => formatNumber(value)}
                    />
                    <Tooltip
                      content={<ChartTooltip />}
                      cursor={{ fill: "hsl(var(--elevated))", opacity: 0.4 }}
                    />
                    <Legend
                      iconType="circle"
                      iconSize={8}
                      wrapperStyle={{ fontSize: 12, color: "hsl(var(--muted))", paddingTop: 12 }}
                    />
                    <Bar
                      dataKey="newSignups"
                      name="New signups"
                      fill="hsl(var(--positive))"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={22}
                    />
                    <Bar
                      dataKey="churned"
                      name="Churned"
                      fill="hsl(var(--negative))"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={22}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
