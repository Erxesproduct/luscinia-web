"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImage, setActiveImage] = useState(product.images[0] || product.thumbnail);
  const [qty, setQty] = useState(1);

  const saved = isWishlisted(product.id);
  const maxQty = product.hasInventory ? Math.max(1, product.stock) : 20;

  return (
    <section className="ls-section" style={{ paddingTop: 36 }}>
      <div className="ls-container">
        <div style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-muted)", flexWrap: "wrap" }}>
          <Link href="/products" style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--burgundy)", fontWeight: 600 }}>
            <ArrowLeft size={14} /> Бүтээгдэхүүн
          </Link>
          <span>/</span>
          <Link href={`/brands/${product.brandSlug}`}>{product.brandName}</Link>
          <span>/</span>
          <span>{product.subCategoryLabel}</span>
        </div>

        <div className="ls-grid-asymmetric-60-40" style={{ alignItems: "start" }}>
          {/* Gallery */}
          <div>
            <div
              style={{
                background: "#ffffff",
                border: "1px solid var(--border-warm)",
                borderRadius: 16,
                padding: 32,
                aspectRatio: "4 / 4",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={activeImage}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>

            {product.images.length > 1 && (
              <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
                {product.images.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    style={{
                      width: 74,
                      height: 74,
                      borderRadius: 10,
                      border: activeImage === img ? "2px solid var(--burgundy)" : "1px solid var(--border-warm)",
                      background: "#ffffff",
                      padding: 6,
                      cursor: "pointer",
                    }}
                  >
                    <img src={img} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Panel */}
          <div style={{ minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <Link href={`/brands/${product.brandSlug}`} className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
                {product.brandName}
              </Link>
              <span style={{ color: "var(--ink-muted)", fontSize: 12 }}>· {product.subCategoryLabel}</span>
              <span style={{ color: "var(--ink-muted)", fontSize: 12 }}>· SKU: {product.sku}</span>
            </div>

            <h1 className="ls-display" style={{ fontSize: "clamp(32px, 3.8vw, 46px)", margin: "10px 0 14px", fontWeight: 500 }}>
              {product.name}
            </h1>

            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ fontSize: 28, fontWeight: 700, color: "var(--espresso)" }}>
                {formatMnt(product.price)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span style={{ fontSize: 16, color: "var(--ink-muted)", textDecoration: "line-through" }}>
                    {formatMnt(product.compareAtPrice)}
                  </span>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: 999,
                      background: "var(--burgundy)",
                      color: "var(--ivory)",
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    -{product.discountPercent}% хямдрал
                  </span>
                </>
              )}
            </div>

            <div style={{ marginBottom: 22 }}>
              {product.inStock ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 13,
                    fontWeight: 700,
                    color: "var(--forest)",
                  }}
                >
                  <CheckCircle2 size={15} />
                  {product.hasInventory ? `Бэлэн байна (${product.stock} ширхэг)` : "Бэлэн худалдаалж байна"}
                </span>
              ) : (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 13,
                    fontWeight: 700,
                    color: "var(--burgundy)",
                  }}
                >
                  Одоогоор дууссан байна
                </span>
              )}
            </div>

            <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--ink-muted)", marginBottom: 26, whiteSpace: "pre-line" }}>
              {product.description}
            </p>

            {/* Quantity & Add to Cart */}
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 24 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "1px solid rgba(33,26,23,0.22)",
                  borderRadius: 999,
                  background: "#ffffff",
                  height: 46,
                }}
              >
                <button
                  type="button"
                  aria-label="Тоо багасгах"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ width: 42, height: "100%", border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <Minus size={15} />
                </button>
                <span style={{ minWidth: 32, textAlign: "center", fontWeight: 700, fontSize: 15 }}>{qty}</span>
                <button
                  type="button"
                  aria-label="Тоо нэмэх"
                  onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                  style={{ width: 42, height: "100%", border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                className="ls-btn ls-btn-primary"
                style={{ flex: 1, minWidth: 200 }}
                onClick={() => addToCart(product, qty)}
              >
                <ShoppingBag size={16} />
                <span>{product.inStock ? "Сагсанд нэмэх" : "Дууссан"}</span>
              </button>

              <button
                type="button"
                className="ls-icon-btn"
                aria-label="Хадгалах"
                onClick={() => toggleWishlist(product.id, product.name)}
                style={{
                  width: 46,
                  height: 46,
                  background: saved ? "var(--burgundy)" : "#ffffff",
                  color: saved ? "var(--ivory)" : "var(--espresso)",
                }}
              >
                <Heart size={17} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Trust cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: "13px 16px",
                  borderRadius: 10,
                  background: "var(--ivory-soft)",
                  border: "1px solid var(--border-warm)",
                  fontSize: 13.5,
                }}
              >
                <ShieldCheck size={18} style={{ color: "var(--burgundy)", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>100% Албан ёсны Итали бүтээгдэхүүн</strong>
                  <div style={{ color: "var(--ink-muted)", fontSize: 13 }}>
                    Luscinia LLC нь Marvis, Proraso, Tenax, Valobra брэндүүдийн Монгол дахь албан ёсны дистрибьютер.
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: "13px 16px",
                  borderRadius: 10,
                  background: "var(--ivory-soft)",
                  border: "1px solid var(--border-warm)",
                  fontSize: 13.5,
                }}
              >
                <Truck size={18} style={{ color: "var(--forest)", flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Улаанбаатар хот дотор 150,000₮+ үнэгүй хүргэлт</strong>
                  <div style={{ color: "var(--ink-muted)", fontSize: 13 }}>
                    СБД 1-р хороо, The One Residence дэлгүүрээс өөрийн биеэр үнэ төлбөргүй авах боломжтой.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: 72 }}>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)", marginBottom: 8 }}>
              Ижил брэндийн сонголтууд
            </div>
            <h2 className="ls-display" style={{ fontSize: 34, margin: "0 0 24px", fontWeight: 500 }}>
              Танд таалагдаж магадгүй
            </h2>
            <div className="ls-grid-4">
              {related.map((rp) => (
                <ProductCard key={rp.id} product={rp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
