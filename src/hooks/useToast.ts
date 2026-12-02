"use client";

import { create } from "zustand";

export type ToastVariant = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastState {
  toasts: ToastItem[];
  push: (toast: Omit<ToastItem, "id">) => void;
  dismiss: (id: string) => void;
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }].slice(-4) }));
  },
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}));

function notify(variant: ToastVariant, title: string, description?: string) {
  useToastStore.getState().push({ variant, title, description });
}

export const toast = {
  success: (title: string, description?: string) => notify("success", title, description),
  error: (title: string, description?: string) => notify("error", title, description),
  info: (title: string, description?: string) => notify("info", title, description),
};
