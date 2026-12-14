"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastNotice() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        background: "var(--espresso)",
        color: "var(--ivory)",
        padding: "12px 20px",
        borderRadius: 999,
        boxShadow: "0 16px 40px rgba(0,0,0,0.28)",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontSize: 13.5,
        fontWeight: 600,
        maxWidth: "calc(100vw - 32px)",
      }}
    >
      <CheckCircle2 size={16} style={{ color: "var(--champagne)", flexShrink: 0 }} />
      <span>{toastMessage}</span>
    </div>
  );
}
