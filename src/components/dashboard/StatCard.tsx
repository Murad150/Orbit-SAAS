"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  TrendingDown,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Stat, StatKey } from "@/lib/mockData";
import { cn, formatChange, formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

const icons: Record<StatKey, LucideIcon> = {
  mrr: DollarSign,
  activeUsers: Users,
  newSignups: UserPlus,
  churnRate: TrendingDown,
};

function formatValue(stat: Stat) {
  if (stat.format === "currency") return formatCurrency(stat.value);
  if (stat.format === "percent") return formatPercent(stat.value);
  return formatNumber(stat.value);
}

export function StatCard({ stat }: { stat: Stat }) {
  const Icon = icons[stat.key];
  const increasing = stat.change >= 0;
  const isGood = stat.key === "churnRate" ? !increasing : increasing;
  const TrendIcon = increasing ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium uppercase tracking-wide text-muted">
            {stat.label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">
            {formatValue(stat)}
          </p>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold",
            isGood ? "bg-positive/10 text-positive" : "bg-negative/10 text-negative",
          )}
        >
          <TrendIcon className="h-3.5 w-3.5" aria-hidden="true" />
          {formatChange(stat.change)}
        </span>
        <span className="text-xs text-muted">vs previous period</span>
      </div>
    </Card>
  );
}

export function StatCardSkeleton() {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2.5">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-7 w-32" />
        </div>
        <Skeleton className="h-9 w-9 rounded-lg" />
      </div>
      <div className="mt-4 flex items-center gap-2">
        <Skeleton className="h-5 w-14" />
        <Skeleton className="h-3 w-24" />
      </div>
    </Card>
  );
}
