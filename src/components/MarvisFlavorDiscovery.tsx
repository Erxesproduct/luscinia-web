"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { getAvailableMarvisFlavors, getProductsByFlavor, formatMnt } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function MarvisFlavorDiscovery() {
  const flavors = useMemo(() => getAvailableMarvisFlavors(), []);
  const [selectedKey, setSelectedKey] = useState<string>(flavors[0]?.key || "");
  const { addToCart } = useStore();

  const activeFlavor = flavors.find((f) => f.key === selectedKey) || flavors[0];
  const matchingProducts = useMemo(
    () => (activeFlavor ? getProductsByFlavor(activeFlavor.key) : []),
    [activeFlavor]
  );

  if (!activeFlavor) return null;

  return (
    <section
      style={{
        background: "var(--ivory)",
        paddingBlock: 76,
        borderBottom: "1px solid var(--border-warm)",
      }}
    >
      <div className="ls-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 20,
            marginBottom: 32,
          }}
        >
          <div>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
              MARVIS FLAVOR ARCHIVE · БЭЛЭН БАЙГАА АМТУУД
            </div>
            <h2 className="ls-display" style={{ fontSize: "clamp(32px, 4vw, 48px)", margin: "8px 0 0", fontWeight: 500 }}>
              Амтны цуглуулгаа сонгоорой
            </h2>
          </div>
          <Link href="/brands/marvis" className="ls-btn ls-btn-outline-dark" style={{ minHeight: 40, padding: "8px 18px" }}>
            Бүх Marvis үзэх <ArrowRight size={14} />
          </Link>
        </div>

        {/* Interactive Flavor Pills */}
        <div
          role="tablist"
          aria-label="Marvis амтны сонголт"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            marginBottom: 34,
          }}
        >
          {flavors.map((fl) => {
            const isSelected = fl.key === activeFlavor.key;
            return (
              <button
                key={fl.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedKey(fl.key)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "10px 16px",
                  borderRadius: 999,
                  border: isSelected ? `1.5px solid ${fl.color}` : "1px solid var(--border-warm)",
                  background: isSelected ? fl.color : "#ffffff",
                  color: isSelected ? "#faf7f2" : "var(--espresso)",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: isSelected ? "#faf7f2" : fl.color,
                    flexShrink: 0,
                  }}
                />
                <span>{fl.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Flavor Editorial Panel */}
        <div
          className="ls-grid-asymmetric-40-60"
          style={{
            background: "#ffffff",
            border: "1px solid var(--border-warm)",
            borderRadius: 16,
            padding: "28px",
            boxShadow: "var(--shadow-editorial)",
          }}
        >
          <div
            style={{
              background: `linear-gradient(145deg, ${activeFlavor.color}16 0%, var(--ivory-soft) 100%)`,
              borderRadius: 12,
              padding: 28,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${activeFlavor.color}30`,
            }}
          >
            <img
              src={activeFlavor.thumbnail}
              alt={activeFlavor.name}
              style={{
                width: "100%",
                maxWidth: 260,
                aspectRatio: "1 / 1",
                objectFit: "contain",
              }}
            />
            <div
              style={{
                marginTop: 14,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 14px",
                borderRadius: 999,
                background: activeFlavor.color,
                color: "#faf7f2",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {activeFlavor.count} бэлэн сонголт
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <div className="ls-eyebrow" style={{ color: activeFlavor.color }}>
              MARVIS · ФЛОРЕНЦ, ИТАЛИ
            </div>
            <h3 className="ls-display" style={{ fontSize: "clamp(30px, 3.6vw, 44px)", margin: "8px 0 8px", fontWeight: 500 }}>
              {activeFlavor.name}
            </h3>
            <p style={{ fontSize: 15, color: "var(--ink-muted)", margin: "0 0 22px" }}>
              {activeFlavor.mnNote} — бэлэн байгаа савлагаа болон ам зайлагчаас сонгоно уу.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {matchingProducts.slice(0, 4).map((prod) => (
                <div
                  key={prod.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "60px minmax(0, 1fr) auto",
                    gap: 14,
                    alignItems: "center",
                    padding: "12px 14px",
                    borderRadius: 10,
                    background: "var(--ivory-soft)",
                    border: "1px solid var(--border-warm)",
                  }}
                >
                  <Link href={`/products/${prod.id}`}>
                    <img
                      src={prod.thumbnail}
                      alt={prod.name}
                      style={{
                        width: 60,
                        height: 60,
                        objectFit: "contain",
                        background: "#ffffff",
                        borderRadius: 8,
                        padding: 4,
                      }}
                    />
                  </Link>
                  <div style={{ minWidth: 0 }}>
                    <Link
                      href={`/products/${prod.id}`}
                      style={{ fontSize: 14, fontWeight: 600, display: "block", color: "var(--espresso)" }}
                    >
                      {prod.name}
                    </Link>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--burgundy)", marginTop: 2 }}>
                      {formatMnt(prod.price)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(prod, 1)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      minHeight: 36,
                      padding: "7px 14px",
                      borderRadius: 999,
                      border: "none",
                      background: activeFlavor.color,
                      color: "#faf7f2",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <ShoppingBag size={13} />
                    <span>Сагсанд</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
