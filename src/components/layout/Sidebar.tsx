"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Orbit, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { useProfile } from "@/hooks/useProfile";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/hooks/useUiStore";
import { isActivePath, navItems } from "./nav";

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const profile = useProfile((state) => state.profile);

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-line bg-surface transition-[width] duration-300 ease-out lg:flex",
        collapsed ? "w-20" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-line",
          collapsed ? "justify-center px-2" : "gap-2.5 px-4",
        )}
      >
        <Link
          href="/dashboard"
          className="flex min-w-0 items-center gap-2.5 rounded-lg"
          aria-label="Orbit home"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-fg shadow-sm">
            <Orbit className="h-5 w-5" aria-hidden="true" />
          </span>
          {!collapsed && (
            <span className="truncate text-[15px] font-semibold tracking-tight text-ink">
              Orbit
            </span>
          )}
        </Link>
        {!collapsed && (
          <span className="ml-auto rounded-md bg-elevated px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted ring-1 ring-inset ring-line">
            Pro
          </span>
        )}
      </div>

      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
        <p
          className={cn(
            "px-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted",
            collapsed && "sr-only",
          )}
        >
          Workspace
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-accent/10 text-accent"
                      : "text-muted hover:bg-elevated hover:text-ink",
                  )}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span className={cn("truncate", collapsed && "sr-only")}>{item.label}</span>
                  {active && !collapsed && (
                    <span
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 space-y-2 border-t border-line p-3">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-elevated",
            collapsed && "justify-center",
          )}
          title={collapsed ? "Account settings" : undefined}
        >
          <Avatar name={profile.name} src={profile.avatar || undefined} size="sm" />
          {!collapsed && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-ink">
                {profile.name}
              </span>
              <span className="block truncate text-xs text-muted">{profile.email}</span>
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-muted transition-colors hover:bg-elevated hover:text-ink",
            collapsed && "justify-center px-0",
          )}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-[18px] w-[18px]" aria-hidden="true" />
          ) : (
            <>
              <PanelLeftClose className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
