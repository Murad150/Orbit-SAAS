"use client";

import { usePathname, useRouter } from "next/navigation";
import { Bell, CreditCard, LogOut, Menu, UserRound, UserPlus, Zap } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/Dropdown";
import { useProfile } from "@/hooks/useProfile";
import { useUiStore } from "@/hooks/useUiStore";
import { toast } from "@/hooks/useToast";
import { GlobalSearch } from "./GlobalSearch";
import { ThemeToggle } from "./ThemeToggle";
import { pageTitles } from "./nav";

const notifications = [
  {
    id: "n1",
    icon: UserPlus,
    title: "Ruby Bennett signed up",
    time: "38m ago",
  },
  {
    id: "n2",
    icon: Zap,
    title: "Grace Okafor upgraded to Enterprise",
    time: "12m ago",
  },
  {
    id: "n3",
    icon: CreditCard,
    title: "Payment failed for Lucas Silva",
    time: "2h ago",
  },
];

export function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const setMobileNavOpen = useUiStore((state) => state.setMobileNavOpen);
  const profile = useProfile((state) => state.profile);
  const title = pageTitles[pathname] ?? "Orbit";

  return (
    <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 border-b border-line bg-canvas/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Open navigation"
        className="-ml-1.5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-ink lg:hidden"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <h1 className="min-w-0 truncate text-base font-semibold tracking-tight text-ink sm:text-lg">
        {title}
      </h1>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <GlobalSearch />

        <Dropdown
          ariaLabel="Notifications"
          buttonClassName="relative h-9 w-9"
          panelClassName="p-0"
          panelWidth="w-80"
          trigger={
            <>
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-accent ring-2 ring-canvas" />
            </>
          }
        >
          {(close) => (
            <div>
              <div className="flex items-center justify-between border-b border-line px-3.5 py-3">
                <p className="text-sm font-semibold text-ink">Notifications</p>
                <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
                  3 new
                </span>
              </div>
              <ul className="divide-y divide-line">
                {notifications.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.id} className="flex gap-3 px-3.5 py-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-elevated text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-ink">{item.title}</p>
                        <p className="mt-0.5 text-xs text-muted">{item.time}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="border-t border-line p-1.5">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    close();
                    toast.success("You're all caught up", "No unread notifications left.");
                  }}
                  className="w-full rounded-lg px-2.5 py-2 text-center text-xs font-medium text-accent transition-colors hover:bg-elevated"
                >
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </Dropdown>

        <ThemeToggle />

        <div className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />

        <Dropdown
          ariaLabel="Account menu"
          buttonClassName="h-9 w-9 rounded-full"
          panelWidth="w-60"
          trigger={<Avatar name={profile.name} src={profile.avatar || undefined} size="sm" />}
        >
          {(close) => (
            <div>
              <div className="flex items-center gap-2.5 px-2.5 py-2.5">
                <Avatar name={profile.name} src={profile.avatar || undefined} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{profile.name}</p>
                  <p className="truncate text-xs text-muted">{profile.email}</p>
                </div>
              </div>
              <MenuSeparator />
              <MenuItem
                icon={<UserRound className="h-4 w-4" aria-hidden="true" />}
                onClick={() => {
                  close();
                  router.push("/settings");
                }}
              >
                Profile settings
              </MenuItem>
              <MenuItem
                icon={<Bell className="h-4 w-4" aria-hidden="true" />}
                onClick={() => {
                  close();
                  router.push("/settings");
                }}
              >
                Notifications
              </MenuItem>
              <MenuSeparator />
              <MenuItem
                danger
                icon={<LogOut className="h-4 w-4" aria-hidden="true" />}
                onClick={() => {
                  close();
                  toast.info("Demo workspace", "Sign-out is disabled in this demo.");
                }}
              >
                Sign out
              </MenuItem>
            </div>
          )}
        </Dropdown>
      </div>
    </header>
  );
}
