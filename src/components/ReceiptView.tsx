"use client";

import React from "react";
import { Printer, ReceiptText } from "lucide-react";
import type { LocalOrder } from "@/lib/types";
import { formatMnt } from "@/lib/catalog";

interface ReceiptViewProps {
  order: LocalOrder;
}

export function ReceiptView({ order }: ReceiptViewProps) {
  const ebarimtLabel =
    order.ebarimt.receiptStatus === "issued"
      ? `eBarimt баримт олгогдсон (ДДТД: ${order.ebarimt.ddtd || "—"})`
      : order.ebarimt.receiptStatus === "issued_sandbox"
      ? `eBarimt Sandbox баримт (ДДТД: ${order.ebarimt.ddtd || "TEST"})`
      : "eBarimt PosAPI холболт хүлээгдэж байна (төлбөр баталгаажмагц баримт үүснэ)";

  return (
    <div
      style={{
        padding: 20,
        borderRadius: 12,
        background: "#ffffff",
        border: "1px solid var(--border-warm)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
          <ReceiptText size={18} style={{ color: "var(--burgundy)" }} />
          <span>Захиалгын баримт · #{order.orderNumber}</span>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="ls-btn ls-btn-outline-dark"
          style={{ minHeight: 34, padding: "5px 13px", fontSize: 11.5 }}
        >
          <Printer size={13} /> Хэвлэх
        </button>
      </div>

      <div style={{ fontSize: 13.5, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span style={{ color: "var(--ink-muted)" }}>Баримтын төрөл</span>
          <strong>
            {order.ebarimt.recipientType === "organization"
              ? `Байгууллага (ТТД: ${order.ebarimt.organizationTin || "—"})`
              : "Хувь хүн"}
          </strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
          <span>{formatMnt(order.subtotal)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span style={{ color: "var(--ink-muted)" }}>Хүргэлт ({order.deliveryZoneName})</span>
          <span>{order.deliveryFee === 0 ? "Үнэгүй (0₮)" : formatMnt(order.deliveryFee)}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span style={{ color: "var(--ink-muted)" }}>НӨАТ-гүй дүн / НӨАТ (10%)</span>
          <span>
            {formatMnt(order.ebarimt.netAmount)} / {formatMnt(order.ebarimt.vatAmount)}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            paddingTop: 10,
            borderTop: "1px dashed var(--border-warm)",
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          <span>Нийт дүн</span>
          <span style={{ color: "var(--burgundy)" }}>{formatMnt(order.total)}</span>
        </div>

        <div
          style={{
            marginTop: 8,
            padding: "10px 12px",
            borderRadius: 8,
            background: "var(--ivory)",
            fontSize: 12.5,
            color: "var(--ink-muted)",
          }}
        >
          <strong>eBarimt төлөв:</strong> {ebarimtLabel}
        </div>
      </div>
    </div>
  );
}
