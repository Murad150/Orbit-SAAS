"use client";

import { useEffect } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useToastStore, type ToastItem } from "@/hooks/useToast";
import { cn } from "@/lib/utils";

const variantStyles = {
  success: {
    icon: CheckCircle2,
    iconClass: "text-positive",
    ring: "ring-positive/25",
  },
  error: {
    icon: AlertCircle,
    iconClass: "text-negative",
    ring: "ring-negative/25",
  },
  info: {
    icon: Info,
    iconClass: "text-accent",
    ring: "ring-accent/25",
  },
};

function Toast({ toast }: { toast: ToastItem }) {
  const dismiss = useToastStore((state) => state.dismiss);
  const { icon: Icon, iconClass, ring } = variantStyles[toast.variant];

  useEffect(() => {
    const timer = window.setTimeout(() => dismiss(toast.id), 4600);
    return () => window.clearTimeout(timer);
  }, [dismiss, toast.id]);

  return (
    <div
      role="status"
      className={cn(
        "pointer-events-auto flex w-full animate-slide-up items-start gap-3 rounded-xl border border-line bg-surface p-3.5 shadow-pop ring-1",
        ring,
      )}
    >
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", iconClass)} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 text-sm text-muted">{toast.description}</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Dismiss notification"
        className="rounded-md p-1 text-muted transition-colors hover:bg-elevated hover:text-ink"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col gap-2 sm:inset-x-auto sm:right-6 sm:w-[360px]"
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
