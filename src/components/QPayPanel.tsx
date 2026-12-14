"use client";

import React from "react";
import { ExternalLink, Info, QrCode, ShieldCheck } from "lucide-react";
import type { OrderQPayInfo } from "@/lib/types";
import { formatMnt } from "@/lib/catalog";

interface QPayPanelProps {
  orderNumber?: string;
  amount: number;
  qpay?: OrderQPayInfo;
}

export function QPayPanel({ orderNumber, amount, qpay }: QPayPanelProps) {
  const isLiveOrSandbox = qpay && qpay.mode !== "pending_config" && qpay.qrImage;

  return (
    <div
      style={{
        padding: 18,
        borderRadius: 12,
        background: "var(--ivory-soft)",
        border: "1px solid var(--border-warm)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 10, flexWrap: "wrap" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 14.5 }}>
          <QrCode size={18} style={{ color: "var(--burgundy)" }} />
          <span>QPay төлбөр</span>
        </div>
        <span
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: 999,
            background: isLiveOrSandbox ? "rgba(36,59,50,0.12)" : "rgba(199,168,120,0.24)",
            color: isLiveOrSandbox ? "var(--forest)" : "var(--espresso)",
          }}
        >
          {isLiveOrSandbox ? (qpay.mode === "sandbox" ? "QPay Sandbox" : "QPay Идэвхтэй") : "QPay тохиргоо хүлээгдэж байна"}
        </span>
      </div>

      {isLiveOrSandbox ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", textAlign: "center" }}>
          <img
            src={`data:image/png;base64,${qpay.qrImage}`}
            alt={`QPay QR код ${orderNumber || ""}`}
            style={{ width: 200, height: 200, borderRadius: 10, border: "1px solid var(--border-warm)", background: "#ffffff", padding: 8 }}
          />
          <div style={{ fontSize: 14, fontWeight: 700 }}>Төлөх дүн: {formatMnt(amount)}</div>
          {qpay.urls && qpay.urls.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {qpay.urls.slice(0, 8).map((u) => (
                <a
                  key={u.name}
                  href={u.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 12px",
                    borderRadius: 8,
                    border: "1px solid var(--border-warm)",
                    background: "#ffffff",
                    fontSize: 12.5,
                    fontWeight: 600,
                  }}
                >
                  <span>{u.description || u.name}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5, color: "var(--ink-muted)", lineHeight: 1.65 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
            <Info size={16} style={{ color: "var(--burgundy)", flexShrink: 0, marginTop: 3 }} />
            <div>
              Захиалгын нийт дүн <strong style={{ color: "var(--espresso)" }}>{formatMnt(amount)}</strong> нь
              QPay v2 API-тай холбогдоход бэлэн. Мерчантын QPay түлхүүрийг erxes админаас
              (<strong>Settings → Payments → QPay</strong>) болон орчны хувьсагчаар холбосноор шууд QR
              нэхэмжлэх үүснэ.
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--forest)", fontWeight: 600 }}>
            <ShieldCheck size={14} />
            <span>Одоогоор туршилтын горимд захиалга бүртгэгдэж, бодит мөнгө татахгүй.</span>
          </div>
        </div>
      )}
    </div>
  );
}
