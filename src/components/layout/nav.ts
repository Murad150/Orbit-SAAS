import { ChartLine, LayoutDashboard, Settings, Users, type LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/users", icon: Users },
  { label: "Analytics", href: "/analytics", icon: ChartLine },
  { label: "Settings", href: "/settings", icon: Settings },
];

export const pageTitles: Record<string, string> = {
  "/dashboard": "Overview",
  "/users": "Users",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
