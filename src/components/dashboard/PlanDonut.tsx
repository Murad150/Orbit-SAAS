"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardHeader } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { planColors, type PlanRevenue } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import { CurrencyTooltip } from "./ChartTooltip";

interface PlanDonutProps {
  data: PlanRevenue[] | null;
  loading?: boolean;
}

export function PlanDonut({ data, loading = false }: PlanDonutProps) {
  const total = data?.reduce((sum, entry) => sum + entry.revenue, 0) ?? 0;

  return (
    <Card className="flex flex-col">
      <CardHeader title="Revenue by plan" description="Share of MRR by subscription tier" />

      <div className="flex flex-1 flex-col justify-center px-5 py-5">
        {loading ? (
          <div className="flex flex-col items-center gap-6" aria-hidden="true">
            <div className="relative grid h-[220px] w-[220px] place-items-center">
              <Skeleton className="h-[220px] w-[220px] rounded-full" />
              <div className="absolute h-[120px] w-[120px] rounded-full bg-surface" />
            </div>
            <div className="w-full space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          </div>
        ) : !data || total === 0 ? (
          <div className="flex h-[300px] flex-col items-center justify-center gap-1 text-center">
            <p className="text-sm font-medium text-ink">No plan revenue yet</p>
            <p className="text-xs text-muted">Revenue will appear here once plans are billed.</p>
          </div>
        ) : (
          <>
            <div className="relative">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="revenue"
                    nameKey="plan"
                    cx="50%"
                    cy="50%"
                    innerRadius={64}
                    outerRadius={92}
                    paddingAngle={2}
                    strokeWidth={0}
                  >
                    {data.map((entry) => (
                      <Cell key={entry.plan} fill={planColors[entry.plan]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CurrencyTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[11px] font-medium uppercase tracking-wide text-muted">
                  Total MRR
                </span>
                <span className="mt-0.5 text-xl font-semibold tracking-tight text-ink">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {data.map((entry) => {
                const share = total > 0 ? Math.round((entry.revenue / total) * 100) : 0;
                return (
                  <li key={entry.plan} className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 text-muted">
                      <span
                        className="h-2.5 w-2.5 rounded-sm"
                        style={{ backgroundColor: planColors[entry.plan] }}
                        aria-hidden="true"
                      />
                      {entry.plan}
                    </span>
                    <span className="flex items-baseline gap-2">
                      <span className="font-medium tabular-nums text-ink">
                        {formatCurrency(entry.revenue)}
                      </span>
                      <span className="w-9 text-right text-xs tabular-nums text-muted">
                        {share}%
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </Card>
  );
}
