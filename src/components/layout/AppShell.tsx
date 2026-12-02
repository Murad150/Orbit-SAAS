"use client";

import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/Toast";
import { useProfileSync } from "@/hooks/useProfile";
import { useThemeSync } from "@/hooks/useTheme";
import { useUiStore } from "@/hooks/useUiStore";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function AppShell({ children }: { children: ReactNode }) {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const hydrateSidebar = useUiStore((state) => state.hydrateSidebar);

  useThemeSync();
  useProfileSync();

  useEffect(() => {
    hydrateSidebar();
  }, [hydrateSidebar]);

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar />
      <MobileNav />
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding] duration-300 ease-out",
          collapsed ? "lg:pl-20" : "lg:pl-64",
        )}
      >
        <Topbar />
        <main id="main-content" className="flex-1 px-4 pb-16 pt-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1400px]">{children}</div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
