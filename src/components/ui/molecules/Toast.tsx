"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

type ToastVariant = "success" | "error" | "warning" | "info";

interface ToastProps {
  message: string;
  variant?: ToastVariant;
  onClose?: () => void;
  duration?: number;
  className?: string;
}

const variantStyles: Record<ToastVariant, string> = {
  success: "bg-green-600 text-white",
  error: "bg-red-600 text-white",
  warning: "bg-yellow-500 text-white",
  info: "bg-blue-600 text-white",
};

const variantIcons: Record<ToastVariant, string> = {
  success: "✓",
  error: "✕",
  warning: "⚠",
  info: "ℹ",
};

function Toast({
  message,
  variant = "info",
  onClose,
  duration = 5000,
  className,
}: ToastProps) {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    if (duration <= 0) return;
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-center gap-2 rounded-lg px-4 py-3 shadow-lg",
        "animate-slide-in",
        variantStyles[variant],
        className
      )}
    >
      <span className="text-lg font-bold" aria-hidden="true">
        {variantIcons[variant]}
      </span>
      <p className="flex-1 text-sm font-medium">{message}</p>
      {onClose && (
        <button
          onClick={() => {
            setVisible(false);
            onClose();
          }}
          className="ml-2 text-white/80 hover:text-white focus:outline-none"
          aria-label="Close notification"
        >
          ✕
        </button>
      )}
    </div>
  );
}

function ToastContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
      {children}
    </div>
  );
}

export { Toast, ToastContainer };
export type { ToastProps, ToastVariant };
