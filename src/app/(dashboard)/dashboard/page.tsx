"use client";

import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { PlanDonut } from "@/components/dashboard/PlanDonut";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { StatCard, StatCardSkeleton } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { useProfile } from "@/hooks/useProfile";
import { fetchOverview, fetchPlanRevenue, type OverviewData } from "@/lib/mockApi";
import { planRevenue as seededPlanRevenue, overviewRanges, type OverviewRange } from "@/lib/mockData";

type LoadState = "loading" | "ready" | "error";

const greetingFor = (hour: number) => {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

export default function DashboardPage() {
  const profileName = useProfile((state) => state.profile.name);
  const [range, setRange] = useState<OverviewRange>("30d");
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [planData, setPlanData] = useState(seededPlanRevenue);
  const [status, setStatus] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    setGreeting(greetingFor(new Date().getHours()));
  }, []);

  useEffect(() => {
    let active = true;
    setStatus("loading");

    fetchOverview(range)
      .then((data) => {
        if (!active) return;
        setOverview(data);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [range, attempt]);

  useEffect(() => {
    let active = true;
    fetchPlanRevenue()
      .then((data) => {
        if (active) setPlanData(data);
      })
      .catch(() => {
        // The donut keeps its seed data if the request fails.
      });
    return () => {
      active = false;
    };
  }, []);

  const loading = status === "loading";
  const firstName = profileName.trim().split(/\s+/)[0];
  const rangeLabel =
    overviewRanges.find((option) => option.value === range)?.label ?? "Last 30 days";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            {rangeLabel}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {greeting}, {firstName}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Here&apos;s how Orbit is performing across your workspace.
          </p>
        </div>
        <div className="w-full sm:w-44">
          <Select
            aria-label="Select date range"
            options={overviewRanges}
            value={range}
            onChange={(event) => setRange(event.target.value as OverviewRange)}
          />
        </div>
      </div>

      {status === "error" ? (
        <Card className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-negative/10 text-negative">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">We couldn&apos;t load your metrics</p>
            <p className="mt-1 text-sm text-muted">
              Check your connection and try again.
            </p>
          </div>
          <Button size="sm" variant="secondary" onClick={() => setAttempt((value) => value + 1)}>
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Retry
          </Button>
        </Card>
      ) : (
        <section aria-label="Key metrics">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {loading || !overview
              ? Array.from({ length: 4 }).map((_, index) => <StatCardSkeleton key={index} />)
              : overview.stats.map((stat) => <StatCard key={stat.key} stat={stat} />)}
          </div>
        </section>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <PlanDonut data={planData} />
      </div>

      <RecentActivity items={overview?.activities ?? null} loading={loading} />
    </div>
  );
}
