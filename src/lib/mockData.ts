import type { User, UserPlan } from "@/types/user";

export type OverviewRange = "7d" | "30d" | "90d" | "12m";
export type RevenueRange = "7d" | "30d" | "12m";

export type StatFormat = "currency" | "number" | "percent";
export type StatKey = "mrr" | "activeUsers" | "newSignups" | "churnRate";

export interface Stat {
  key: StatKey;
  label: string;
  value: number;
  format: StatFormat;
  /** Percentage change vs. the previous period. */
  change: number;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
}

export interface MonthlyPerformance {
  label: string;
  mrr: number;
  newSignups: number;
  churned: number;
}

export interface PlanRevenue {
  plan: UserPlan;
  revenue: number;
}

export type ActivityType =
  | "signup"
  | "upgrade"
  | "downgrade"
  | "payment_failed"
  | "cancelled"
  | "invite";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  actor: string;
  email: string;
  description: string;
  createdAt: string;
}

export const overviewRanges: { value: OverviewRange; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "12m", label: "Last 12 months" },
];

export const revenueRanges: { value: RevenueRange; label: string }[] = [
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "12m", label: "12M" },
];

/** The signed-in admin for this demo workspace. */
export const currentAdmin = {
  name: "Avery Chen",
  email: "avery.chen@orbit.app",
  role: "Admin",
};

export const seedUsers: User[] = [
  { id: "usr_001", name: "Avery Chen", email: "avery.chen@orbit.app", role: "Admin", plan: "Enterprise", status: "Active", joinedAt: "2024-02-14" },
  { id: "usr_002", name: "Maya Patel", email: "maya.patel@northwind.io", role: "Admin", plan: "Enterprise", status: "Active", joinedAt: "2024-03-02" },
  { id: "usr_003", name: "Liam O'Connor", email: "liam.oconnor@brightlab.co", role: "Editor", plan: "Pro", status: "Active", joinedAt: "2024-04-18" },
  { id: "usr_004", name: "Sofia Rossi", email: "sofia.rossi@studio.it", role: "Viewer", plan: "Free", status: "Pending", joinedAt: "2024-05-09" },
  { id: "usr_005", name: "Noah Kim", email: "noah.kim@vertex.dev", role: "Editor", plan: "Pro", status: "Active", joinedAt: "2024-06-21" },
  { id: "usr_006", name: "Emma Johansson", email: "emma.johansson@nordic.se", role: "Admin", plan: "Enterprise", status: "Active", joinedAt: "2024-07-03" },
  { id: "usr_007", name: "Lucas Silva", email: "lucas.silva@fabrica.br", role: "Viewer", plan: "Free", status: "Active", joinedAt: "2024-08-12" },
  { id: "usr_008", name: "Olivia Brown", email: "olivia.brown@fieldnotes.com", role: "Editor", plan: "Pro", status: "Suspended", joinedAt: "2024-08-30" },
  { id: "usr_009", name: "Ethan Walker", email: "ethan.walker@westgate.io", role: "Viewer", plan: "Free", status: "Active", joinedAt: "2024-09-15" },
  { id: "usr_010", name: "Aisha Rahman", email: "aisha.rahman@meridian.ae", role: "Editor", plan: "Enterprise", status: "Active", joinedAt: "2024-10-01" },
  { id: "usr_011", name: "Daniel Schmidt", email: "daniel.schmidt@kernwerk.de", role: "Admin", plan: "Pro", status: "Active", joinedAt: "2024-10-22" },
  { id: "usr_012", name: "Yuki Tanaka", email: "yuki.tanaka@sakura.jp", role: "Viewer", plan: "Pro", status: "Pending", joinedAt: "2024-11-05" },
  { id: "usr_013", name: "Grace Okafor", email: "grace.okafor@lagostech.ng", role: "Editor", plan: "Enterprise", status: "Active", joinedAt: "2024-11-19" },
  { id: "usr_014", name: "Mateo García", email: "mateo.garcia@andino.mx", role: "Viewer", plan: "Free", status: "Active", joinedAt: "2024-12-02" },
  { id: "usr_015", name: "Hannah Lee", email: "hannah.lee@brightpath.us", role: "Admin", plan: "Enterprise", status: "Active", joinedAt: "2024-12-18" },
  { id: "usr_016", name: "Oliver Novak", email: "oliver.novak@staklo.cz", role: "Editor", plan: "Pro", status: "Active", joinedAt: "2025-01-08" },
  { id: "usr_017", name: "Isabella Moretti", email: "isabella.moretti@duomo.it", role: "Viewer", plan: "Pro", status: "Suspended", joinedAt: "2025-01-23" },
  { id: "usr_018", name: "Arjun Mehta", email: "arjun.mehta@indigo.in", role: "Editor", plan: "Enterprise", status: "Active", joinedAt: "2025-02-11" },
  { id: "usr_019", name: "Chloe Dubois", email: "chloe.dubois@rive.fr", role: "Viewer", plan: "Free", status: "Active", joinedAt: "2025-02-27" },
  { id: "usr_020", name: "Benjamin Cohen", email: "ben.cohen@harbor.us", role: "Admin", plan: "Pro", status: "Active", joinedAt: "2025-03-14" },
  { id: "usr_021", name: "Nia Williams", email: "nia.williams@cedar.co", role: "Editor", plan: "Pro", status: "Pending", joinedAt: "2025-03-29" },
  { id: "usr_022", name: "Felix Wagner", email: "felix.wagner@alpen.eu", role: "Viewer", plan: "Enterprise", status: "Active", joinedAt: "2025-04-07" },
  { id: "usr_023", name: "Layla Hassan", email: "layla.hassan@cairo.io", role: "Editor", plan: "Free", status: "Active", joinedAt: "2025-04-25" },
  { id: "usr_024", name: "Jack Thompson", email: "jack.thompson@coastal.au", role: "Admin", plan: "Enterprise", status: "Active", joinedAt: "2025-05-13" },
  { id: "usr_025", name: "Zara Ahmed", email: "zara.ahmed@pearl.qa", role: "Viewer", plan: "Pro", status: "Active", joinedAt: "2025-05-30" },
  { id: "usr_026", name: "Elias Lindqvist", email: "elias.lindqvist@fjord.se", role: "Editor", plan: "Pro", status: "Suspended", joinedAt: "2025-06-17" },
  { id: "usr_027", name: "Mia Nakamura", email: "mia.nakamura@kaze.jp", role: "Viewer", plan: "Free", status: "Active", joinedAt: "2025-07-02" },
  { id: "usr_028", name: "Samuel Adeyemi", email: "samuel.adeyemi@eko.ng", role: "Admin", plan: "Enterprise", status: "Active", joinedAt: "2025-07-21" },
  { id: "usr_029", name: "Freya Nilsson", email: "freya.nilsson@tundra.se", role: "Editor", plan: "Pro", status: "Active", joinedAt: "2025-08-09" },
  { id: "usr_030", name: "Diego Fernández", email: "diego.fernandez@lumen.es", role: "Viewer", plan: "Free", status: "Pending", joinedAt: "2025-08-26" },
  { id: "usr_031", name: "Aria Kowalski", email: "aria.kowalski@visla.pl", role: "Editor", plan: "Enterprise", status: "Active", joinedAt: "2025-09-12" },
  { id: "usr_032", name: "Theo Martin", email: "theo.martin@atelier.fr", role: "Viewer", plan: "Pro", status: "Active", joinedAt: "2025-09-29" },
  { id: "usr_033", name: "Priya Nair", email: "priya.nair@monsoon.in", role: "Admin", plan: "Pro", status: "Active", joinedAt: "2025-10-16" },
  { id: "usr_034", name: "Leo Fischer", email: "leo.fischer@rhein.de", role: "Editor", plan: "Free", status: "Suspended", joinedAt: "2025-11-04" },
  { id: "usr_035", name: "Amara Diallo", email: "amara.diallo@sahel.sn", role: "Viewer", plan: "Enterprise", status: "Active", joinedAt: "2025-11-22" },
  { id: "usr_036", name: "Ruby Bennett", email: "ruby.bennett@hollow.uk", role: "Editor", plan: "Pro", status: "Active", joinedAt: "2026-01-10" },
  { id: "usr_037", name: "Kai Andersen", email: "kai.andersen@skarv.no", role: "Viewer", plan: "Free", status: "Active", joinedAt: "2026-02-07" },
  { id: "usr_038", name: "Nora Haddad", email: "nora.haddad@levant.jo", role: "Editor", plan: "Enterprise", status: "Active", joinedAt: "2026-03-03" },
  { id: "usr_039", name: "Marcus Reed", email: "marcus.reed@summit.us", role: "Admin", plan: "Pro", status: "Active", joinedAt: "2026-04-11" },
  { id: "usr_040", name: "Elena Petrova", email: "elena.petrova@balkan.bg", role: "Viewer", plan: "Free", status: "Pending", joinedAt: "2026-05-19" },
];

export const statsByRange: Record<OverviewRange, Stat[]> = {
  "7d": [
    { key: "mrr", label: "MRR", value: 128400, format: "currency", change: 2.4 },
    { key: "activeUsers", label: "Active Users", value: 8420, format: "number", change: 1.8 },
    { key: "newSignups", label: "New Signups", value: 412, format: "number", change: 12.5 },
    { key: "churnRate", label: "Churn Rate", value: 1.2, format: "percent", change: -0.3 },
  ],
  "30d": [
    { key: "mrr", label: "MRR", value: 128400, format: "currency", change: 8.2 },
    { key: "activeUsers", label: "Active Users", value: 8420, format: "number", change: 6.4 },
    { key: "newSignups", label: "New Signups", value: 1684, format: "number", change: 18.2 },
    { key: "churnRate", label: "Churn Rate", value: 2.8, format: "percent", change: -0.6 },
  ],
  "90d": [
    { key: "mrr", label: "MRR", value: 128400, format: "currency", change: 19.6 },
    { key: "activeUsers", label: "Active Users", value: 8420, format: "number", change: 14.1 },
    { key: "newSignups", label: "New Signups", value: 4920, format: "number", change: 22.4 },
    { key: "churnRate", label: "Churn Rate", value: 3.1, format: "percent", change: 0.4 },
  ],
  "12m": [
    { key: "mrr", label: "MRR", value: 128400, format: "currency", change: 64.3 },
    { key: "activeUsers", label: "Active Users", value: 8420, format: "number", change: 48.7 },
    { key: "newSignups", label: "New Signups", value: 18640, format: "number", change: 31.2 },
    { key: "churnRate", label: "Churn Rate", value: 3.6, format: "percent", change: 0.8 },
  ],
};

const DAY_MS = 24 * 60 * 60 * 1000;
const ANCHOR = new Date(2026, 11, 1, 12).getTime();

const dayLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

function buildDailySeries(count: number, base: number, drift: number, wave: number) {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(ANCHOR - (count - 1 - index) * DAY_MS);
    const revenue = base + index * drift + Math.sin(index / 2.2) * wave;
    return {
      label: dayLabel.format(date),
      revenue: Math.round(revenue),
    };
  });
}

const monthlyValues = [
  62400, 65800, 68200, 71600, 74900, 78200, 83600, 88400, 94100, 102800, 114600, 128400,
];
const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export const revenueSeries: Record<RevenueRange, RevenuePoint[]> = {
  "7d": buildDailySeries(7, 3620, 58, 220),
  "30d": buildDailySeries(30, 3380, 22, 280),
  "12m": monthlyValues.map((revenue, index) => ({
    label: monthNames[index],
    revenue,
  })),
};

const signupsByMonth = [286, 304, 322, 348, 361, 394, 432, 466, 498, 542, 588, 634];
const churnedByMonth = [16, 19, 17, 22, 20, 24, 21, 26, 28, 25, 31, 34];

export const monthlyPerformance: MonthlyPerformance[] = monthlyValues.map(
  (mrr, index) => ({
    label: monthNames[index],
    mrr,
    newSignups: signupsByMonth[index],
    churned: churnedByMonth[index],
  }),
);

export const planRevenue: PlanRevenue[] = [
  { plan: "Free", revenue: 1240 },
  { plan: "Pro", revenue: 48200 },
  { plan: "Enterprise", revenue: 78960 },
];

export const planColors: Record<UserPlan, string> = {
  Free: "hsl(var(--muted))",
  Pro: "hsl(var(--accent) / 0.55)",
  Enterprise: "hsl(var(--accent))",
};

function minutesAgo(minutes: number) {
  return new Date(Date.now() - minutes * 60 * 1000).toISOString();
}

export const activities: ActivityItem[] = [
  {
    id: "act_01",
    type: "upgrade",
    actor: "Grace Okafor",
    email: "grace.okafor@lagostech.ng",
    description: "upgraded to the Enterprise plan",
    createdAt: minutesAgo(12),
  },
  {
    id: "act_02",
    type: "signup",
    actor: "Ruby Bennett",
    email: "ruby.bennett@hollow.uk",
    description: "created a new account",
    createdAt: minutesAgo(38),
  },
  {
    id: "act_03",
    type: "payment_failed",
    actor: "Lucas Silva",
    email: "lucas.silva@fabrica.br",
    description: "had a payment attempt fail",
    createdAt: minutesAgo(124),
  },
  {
    id: "act_04",
    type: "invite",
    actor: "Priya Nair",
    email: "priya.nair@monsoon.in",
    description: "invited 3 teammates to the workspace",
    createdAt: minutesAgo(196),
  },
  {
    id: "act_05",
    type: "downgrade",
    actor: "Isabella Moretti",
    email: "isabella.moretti@duomo.it",
    description: "downgraded from Pro to Free",
    createdAt: minutesAgo(310),
  },
  {
    id: "act_06",
    type: "cancelled",
    actor: "Kai Andersen",
    email: "kai.andersen@skarv.no",
    description: "cancelled their subscription",
    createdAt: minutesAgo(540),
  },
  {
    id: "act_07",
    type: "upgrade",
    actor: "Theo Martin",
    email: "theo.martin@atelier.fr",
    description: "upgraded to the Pro plan",
    createdAt: minutesAgo(1480),
  },
  {
    id: "act_08",
    type: "signup",
    actor: "Amara Diallo",
    email: "amara.diallo@sahel.sn",
    description: "created a new account",
    createdAt: minutesAgo(1810),
  },
];
