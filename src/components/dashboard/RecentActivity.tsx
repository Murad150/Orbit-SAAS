"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  MailPlus,
  UserPlus,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import type { ActivityItem, ActivityType } from "@/lib/mockData";
import { cn, formatRelativeTime } from "@/lib/utils";

const activityMeta: Record<
  ActivityType,
  { icon: LucideIcon; className: string; label: string }
> = {
  signup: {
    icon: UserPlus,
    className: "bg-positive/10 text-positive",
    label: "New signup",
  },
  upgrade: {
    icon: ArrowUpRight,
    className: "bg-accent/10 text-accent",
    label: "Upgrade",
  },
  downgrade: {
    icon: ArrowDownRight,
    className: "bg-warning/10 text-warning",
    label: "Downgrade",
  },
  payment_failed: {
    icon: AlertCircle,
    className: "bg-negative/10 text-negative",
    label: "Payment failed",
  },
  cancelled: {
    icon: XCircle,
    className: "bg-negative/10 text-negative",
    label: "Cancelled",
  },
  invite: {
    icon: MailPlus,
    className: "bg-accent/10 text-accent",
    label: "Invite",
  },
};

interface RecentActivityProps {
  items: ActivityItem[] | null;
  loading?: boolean;
}

export function RecentActivity({ items, loading = false }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader
        title="Recent activity"
        description="The latest events across your workspace"
        action={
          <Link
            href="/users"
            className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
          >
            View all users
          </Link>
        }
      />

      {loading ? (
        <ul className="divide-y divide-line" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, index) => (
            <li key={index} className="flex items-center gap-3 px-5 py-3.5">
              <Skeleton className="h-9 w-9 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-2/3" />
                <Skeleton className="h-3 w-20" />
              </div>
            </li>
          ))}
        </ul>
      ) : !items || items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-1 px-5 py-14 text-center">
          <p className="text-sm font-medium text-ink">Nothing to show yet</p>
          <p className="text-xs text-muted">Workspace activity will appear here.</p>
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {items.map((item) => {
            const meta = activityMeta[item.type];
            const Icon = meta.icon;
            return (
              <li key={item.id} className="flex items-start gap-3 px-5 py-3.5">
                <span
                  className={cn(
                    "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg",
                    meta.className,
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink">
                    <span className="font-medium">{item.actor}</span>{" "}
                    <span className="text-muted">{item.description}</span>
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                    <span>{item.email}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={item.createdAt}>{formatRelativeTime(item.createdAt)}</time>
                  </p>
                </div>
                <span className="sr-only">{meta.label}</span>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
