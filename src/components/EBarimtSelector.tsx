"use client";

import React from "react";
import { Building2, ReceiptText, User } from "lucide-react";
import type { EBarimtRecipientType } from "@/lib/types";
import { calculateVatBreakdown, validateOrganizationTin } from "@/lib/ebarimt";
import { formatMnt } from "@/lib/catalog";

interface EBarimtSelectorProps {
  recipientType: EBarimtRecipientType;
  organizationTin: string;
  organizationName: string;
  totalAmount: number;
  onChangeType: (t: EBarimtRecipientType) => void;
  onChangeTin: (v: string) => void;
  onChangeOrgName: (v: string) => void;
}

export function EBarimtSelector({
  recipientType,
  organizationTin,
  organizationName,
  totalAmount,
  onChangeType,
  onChangeTin,
  onChangeOrgName,
}: EBarimtSelectorProps) {
  const { vatAmount, netAmount } = calculateVatBreakdown(totalAmount);
  const tinValid = recipientType === "individual" || !organizationTin.trim() || validateOrganizationTin(organizationTin);

  return (
    <div
      style={{
        padding: 20,
        borderRadius: 12,
        background: "var(--ivory-soft)",
        border: "1px solid var(--border-warm)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <ReceiptText size={18} style={{ color: "var(--burgundy)" }} />
        <strong style={{ fontSize: 15 }}>eBarimt НӨАТ-ын баримт</strong>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 10, marginBottom: 14 }}>
        <button
          type="button"
          onClick={() => onChangeType("individual")}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            minHeight: 44,
            padding: "10px 14px",
            borderRadius: 10,
            border: recipientType === "individual" ? "1.5px solid var(--burgundy)" : "1px solid var(--border-warm)",
            background: recipientType === "individual" ? "var(--burgundy)" : "#ffffff",
            color: recipientType === "individual" ? "var(--ivory)" : "var(--espresso)",
            fontSize: 13.5,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <User size={15} />
          <span>Хувь хүн</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeType("organization")}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            minHeight: 44,
            padding: "10px 14px",
            borderRadius: 10,
            border: recipientType === "organization" ? "1.5px solid var(--burgundy)" : "1px solid var(--border-warm)",
            background: recipientType === "organization" ? "var(--burgundy)" : "#ffffff",
            color: recipientType === "organization" ? "var(--ivory)" : "var(--espresso)",
            fontSize: 13.5,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <Building2 size={15} />
          <span>Байгууллага</span>
        </button>
      </div>

      {recipientType === "organization" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12, marginBottom: 14 }}>
          <div>
            <label htmlFor="ebarimt-tin" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
              Байгууллагын ТТД / Регистр *
            </label>
            <input
              id="ebarimt-tin"
              type="text"
              inputMode="numeric"
              className="ls-input"
              value={organizationTin}
              onChange={(e) => onChangeTin(e.target.value.replace(/[^\d]/g, "").slice(0, 11))}
              placeholder="Жишээ: 5432109"
            />
            {!tinValid && (
              <div style={{ fontSize: 12, color: "var(--burgundy)", marginTop: 4 }}>
                ТТД нь 7 эсвэл 11 оронтой тоо байна.
              </div>
            )}
          </div>
          <div>
            <label htmlFor="ebarimt-org" style={{ display: "block", fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
              Байгууллагын нэр (сонголттой)
            </label>
            <input
              id="ebarimt-org"
              type="text"
              className="ls-input"
              value={organizationName}
              onChange={(e) => onChangeOrgName(e.target.value)}
              placeholder="ХХК нэр"
            />
          </div>
        </div>
      )}

      <div
        style={{
          padding: "10px 14px",
          borderRadius: 8,
          background: "#ffffff",
          border: "1px solid var(--border-warm)",
          fontSize: 13,
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
          color: "var(--ink-muted)",
        }}
      >
        <span>НӨАТ-гүй дүн: <strong style={{ color: "var(--espresso)" }}>{formatMnt(netAmount)}</strong></span>
        <span>НӨАТ (10%): <strong style={{ color: "var(--espresso)" }}>{formatMnt(vatAmount)}</strong></span>
        <span>Нийт: <strong style={{ color: "var(--burgundy)" }}>{formatMnt(totalAmount)}</strong></span>
      </div>
    </div>
  );
}
