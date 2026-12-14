"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, ShoppingBag } from "lucide-react";
import {
  extractProductSize,
  formatMnt,
  getAllMarvisFlavors,
  getProductsByFlavor,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function MarvisFlavorDiscovery() {
  const allFlavors = useMemo(() => getAllMarvisFlavors(), []);
  const availableFlavors = useMemo(() => allFlavors.filter((f) => f.isAvailable !== false), [allFlavors]);
  const soldOutCollectionFlavors = useMemo(() => allFlavors.filter((f) => f.isAvailable === false), [allFlavors]);

  const [selectedKey, setSelectedKey] = useState<string>(availableFlavors[0]?.key || allFlavors[0]?.key || "");
  const { addToCart } = useStore();

  const activeFlavor = allFlavors.find((f) => f.key === selectedKey) || availableFlavors[0];
  const matchingProducts = useMemo(
    () => (activeFlavor ? getProductsByFlavor(activeFlavor.key, true) : []),
    [activeFlavor]
  );

  if (!activeFlavor) return null;

  const isSelectedAvailable = activeFlavor.isAvailable !== false;

  return (
    <section
      style={{
        background: "var(--ivory)",
        paddingBlock: 72,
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
            marginBottom: 28,
          }}
        >
          <div>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
              MARVIS FLAVOR ARCHIVE · {availableFlavors.length} БЭЛЭН АМТ / {allFlavors.length} ЦУГЛУУЛГА
            </div>
            <h2 className="ls-display" style={{ fontSize: "clamp(32px, 4vw, 48px)", margin: "8px 0 0", fontWeight: 500 }}>
              Амтны цуглуулгаа сонгоорой
            </h2>
          </div>
          <Link href="/brands/marvis" className="ls-btn ls-btn-outline-dark" style={{ minHeight: 40, padding: "8px 18px" }}>
            Бүх Marvis үзэх <ArrowRight size={14} />
          </Link>
        </div>

        {/* Available Flavors Row */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--forest)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>
            Одоогоор захиалах боломжтой ({availableFlavors.length})
          </div>
          <div role="tablist" aria-label="Захиалах боломжтой Marvis амтууд" style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
            {availableFlavors.map((fl) => {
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
                    gap: 8,
                    padding: "9px 15px",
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
                  <span style={{ fontSize: 11, opacity: isSelected ? 0.85 : 0.55 }}>({fl.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sold-out Collection Flavors Row (Clearly Distinguished) */}
        {soldOutCollectionFlavors.length > 0 && (
          <div style={{ marginBottom: 30 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-muted)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 8 }}>
              Брэндийн цуглуулгад багтдаг · Одоогоор түр дууссан ({soldOutCollectionFlavors.length})
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {soldOutCollectionFlavors.map((fl) => {
                const isSelected = fl.key === activeFlavor.key;
                return (
                  <button
                    key={fl.key}
                    type="button"
                    onClick={() => setSelectedKey(fl.key)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "7px 14px",
                      borderRadius: 999,
                      border: isSelected ? "1.5px solid var(--espresso)" : "1px dashed rgba(33,26,23,0.26)",
                      background: isSelected ? "var(--espresso)" : "transparent",
                      color: isSelected ? "var(--ivory)" : "var(--ink-muted)",
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ width: 8, height: 8, borderRadius: 999, background: fl.color, opacity: 0.65 }} />
                    <span>{fl.name}</span>
                    <span style={{ fontSize: 11, opacity: 0.75 }}>· Дууссан</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Flavor Editorial Panel */}
        <div
          className="ls-grid-asymmetric-40-60"
          style={{
            background: "#ffffff",
            border: "1px solid var(--border-warm)",
            borderRadius: 16,
            padding: 26,
            boxShadow: "var(--shadow-editorial)",
          }}
        >
          <div
            style={{
              background: `linear-gradient(145deg, ${activeFlavor.color}16 0%, var(--ivory-soft) 100%)`,
              borderRadius: 12,
              padding: 26,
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
                maxWidth: 250,
                aspectRatio: "1 / 1",
                objectFit: "contain",
              }}
            />
            <div
              style={{
                marginTop: 14,
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "5px 14px",
                borderRadius: 999,
                background: isSelectedAvailable ? activeFlavor.color : "var(--espresso)",
                color: "#faf7f2",
                fontSize: 11.5,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {isSelectedAvailable ? `${activeFlavor.count} бэлэн сонголт` : "Цуглуулгын амт · Түр дууссан"}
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
              {activeFlavor.mnNote}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {matchingProducts.map((prod) => {
                const sizeText = extractProductSize(prod.name);
                return (
                  <div
                    key={prod.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "60px minmax(0, 1fr) auto",
                      gap: 14,
                      alignItems: "center",
                      padding: "12px 14px",
                      borderRadius: 10,
                      background: prod.inStock ? "var(--ivory-soft)" : "rgba(33,26,23,0.03)",
                      border: "1px solid var(--border-warm)",
                      opacity: prod.inStock ? 1 : 0.72,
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
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginTop: 4 }}>
                        <span style={{ fontSize: 14, fontWeight: 700, color: "var(--burgundy)" }}>
                          {formatMnt(prod.price)}
                        </span>
                        {sizeText && (
                          <span
                            style={{
                              fontSize: 11.5,
                              fontWeight: 600,
                              padding: "2px 8px",
                              borderRadius: 999,
                              background: "#ffffff",
                              border: "1px solid var(--border-warm)",
                              color: "var(--espresso)",
                            }}
                          >
                            {sizeText}
                          </span>
                        )}
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 4,
                            fontSize: 12,
                            fontWeight: 600,
                            color: prod.inStock ? "var(--forest)" : "var(--ink-muted)",
                          }}
                        >
                          {prod.inStock ? (
                            <>
                              <CheckCircle2 size={12} />
                              {prod.hasInventory ? `Бэлэн (${prod.stock}ш)` : "Бэлэн байна"}
                            </>
                          ) : (
                            <>
                              <Clock size={12} />
                              Түр дууссан
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    {prod.inStock ? (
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
                    ) : (
                      <Link
                        href={`/products/${prod.id}`}
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: "var(--ink-muted)",
                          padding: "7px 12px",
                          borderRadius: 999,
                          border: "1px solid var(--border-warm)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        Үзэх
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
