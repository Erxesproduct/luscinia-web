"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useStore();
  if (!quickViewProduct) return null;

  const p = quickViewProduct;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 90,
        background: "rgba(33, 26, 23, 0.62)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
      onClick={closeQuickView}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(760px, 100%)",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "var(--ivory-soft)",
          borderRadius: 16,
          border: "1px solid var(--border-warm)",
          position: "relative",
          padding: 24,
        }}
      >
        <button
          type="button"
          className="ls-icon-btn"
          onClick={closeQuickView}
          aria-label="Цонх хаах"
          style={{ position: "absolute", top: 16, right: 16 }}
        >
          <X size={16} />
        </button>

        <div className="ls-grid-2" style={{ alignItems: "center", gap: 24 }}>
          <div
            style={{
              background: "#ffffff",
              borderRadius: 12,
              border: "1px solid var(--border-warm)",
              padding: 20,
              aspectRatio: "1 / 1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={p.thumbnail} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>

          <div>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
              {p.brandName} · {p.subCategoryLabel}
            </div>
            <h3 className="ls-display" style={{ fontSize: 30, margin: "8px 0 10px", fontWeight: 600 }}>
              {p.name}
            </h3>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 22, fontWeight: 700 }}>{formatMnt(p.price)}</span>
              {p.compareAtPrice && (
                <span style={{ fontSize: 14, color: "var(--ink-muted)", textDecoration: "line-through" }}>
                  {formatMnt(p.compareAtPrice)}
                </span>
              )}
            </div>
            <p style={{ fontSize: 14, color: "var(--ink-muted)", lineHeight: 1.65, marginBottom: 20 }}>
              {p.description}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                type="button"
                disabled={!p.inStock}
                className="ls-btn ls-btn-primary"
                onClick={() => addToCart(p, 1)}
              >
                <ShoppingBag size={15} />
                {p.inStock ? "Сагсанд нэмэх" : "Одоогоор дууссан"}
              </button>
              <Link href={`/products/${p.id}`} className="ls-btn ls-btn-outline-dark" onClick={closeQuickView}>
                Дэлгэрэнгүй үзэх <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
