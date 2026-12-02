"use client";

import { create } from "zustand";

const COLLAPSE_KEY = "orbit-sidebar-collapsed";

interface UiState {
  sidebarCollapsed: boolean;
  mobileNavOpen: boolean;
  toggleSidebar: () => void;
  setMobileNavOpen: (open: boolean) => void;
  hydrateSidebar: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarCollapsed: false,
  mobileNavOpen: false,

  toggleSidebar: () =>
    set((state) => {
      const next = !state.sidebarCollapsed;
      try {
        window.localStorage.setItem(COLLAPSE_KEY, String(next));
      } catch {
        // Ignore storage failures; the sidebar still collapses for this session.
      }
      return { sidebarCollapsed: next };
    }),

  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),

  hydrateSidebar: () => {
    let collapsed = false;
    try {
      collapsed = window.localStorage.getItem(COLLAPSE_KEY) === "true";
    } catch {
      collapsed = false;
    }
    set({ sidebarCollapsed: collapsed });
  },
}));
