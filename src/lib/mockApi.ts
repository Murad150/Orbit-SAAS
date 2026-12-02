import {
  activities,
  monthlyPerformance,
  planRevenue,
  revenueSeries,
  statsByRange,
  type ActivityItem,
  type MonthlyPerformance,
  type OverviewRange,
  type PlanRevenue,
  type RevenuePoint,
  type RevenueRange,
  type Stat,
} from "@/lib/mockData";

/**
 * The dashboard reads its mock data through these async helpers so the UI has
 * realistic loading states. Swap the bodies for `fetch("/api/...")` calls when
 * moving to a real backend.
 */
const NETWORK_DELAY = 450;

function resolveAfter<T>(value: T, delay = NETWORK_DELAY): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), delay));
}

export interface OverviewData {
  stats: Stat[];
  activities: ActivityItem[];
}

export function fetchOverview(range: OverviewRange): Promise<OverviewData> {
  return resolveAfter({ stats: statsByRange[range], activities: activities.slice(0, 6) });
}

export function fetchRevenueSeries(range: RevenueRange): Promise<RevenuePoint[]> {
  return resolveAfter(revenueSeries[range], 550);
}

export function fetchPlanRevenue(): Promise<PlanRevenue[]> {
  return resolveAfter(planRevenue, 550);
}

export interface AnalyticsData {
  revenue: RevenuePoint[];
  performance: MonthlyPerformance[];
  plans: PlanRevenue[];
  kpis: Stat[];
}

export function fetchAnalytics(range: RevenueRange): Promise<AnalyticsData> {
  return resolveAfter(
    {
      revenue: revenueSeries[range],
      performance: monthlyPerformance,
      plans: planRevenue,
      kpis: statsByRange[range === "12m" ? "12m" : range],
    },
    550,
  );
}
