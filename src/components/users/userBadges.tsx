import { Eye, Pencil, ShieldCheck } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import type { UserPlan, UserRole, UserStatus } from "@/types/user";

const statusTone: Record<UserStatus, BadgeTone> = {
  Active: "positive",
  Suspended: "negative",
  Pending: "warning",
};

export function StatusBadge({ status }: { status: UserStatus }) {
  return (
    <Badge tone={statusTone[status]}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </Badge>
  );
}

const planTone: Record<UserPlan, BadgeTone> = {
  Free: "neutral",
  Pro: "accent",
  Enterprise: "accent",
};

export function PlanBadge({ plan }: { plan: UserPlan }) {
  return (
    <Badge tone={planTone[plan]} className={plan === "Enterprise" ? "font-semibold" : undefined}>
      {plan}
    </Badge>
  );
}

const roleIcon: Record<UserRole, typeof Eye> = {
  Admin: ShieldCheck,
  Editor: Pencil,
  Viewer: Eye,
};

export function RoleBadge({ role }: { role: UserRole }) {
  const Icon = roleIcon[role];
  return (
    <Badge tone="neutral">
      <Icon className="h-3 w-3" aria-hidden="true" />
      {role}
    </Badge>
  );
}
