"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface ProductCardProps {
  product: Product;
  darkSurface?: boolean;
}

export function ProductCard({ product, darkSurface = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article
      className="ls-product-card"
      style={
        darkSurface
          ? {
              background: "rgba(255, 255, 255, 0.05)",
              borderColor: "rgba(244, 239, 231, 0.14)",
              color: "var(--ivory)",
            }
          : undefined
      }
    >
      <div
        className="ls-product-media"
        style={darkSurface ? { background: "rgba(255, 255, 255, 0.96)" } : undefined}
      >
        <Link href={`/products/${product.id}`} style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src={product.thumbnail} alt={product.name} loading="lazy" />
        </Link>

        {/* Top badges */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            display: "flex",
            flexDirection: "column",
            gap: 5,
          }}
        >
          {!product.inStock ? (
            <span
              style={{
                background: "rgba(33, 26, 23, 0.85)",
                color: "var(--ivory)",
                fontSize: 11,
                fontWeight: 700,
                padding: "3px 9px",
                borderRadius: 999,
              }}
            >
              Дууссан
            </span>
          ) : product.discountPercent > 0 ? (
            <span
              style={{
                background: "var(--burgundy)",
                color: "var(--ivory)",
                fontSize: 11,
                fontWeight: 700,
                padding: "3px 9px",
                borderRadius: 999,
              }}
            >
              -{product.discountPercent}%
            </span>
          ) : product.isBestseller ? (
            <span
              style={{
                background: "var(--champagne)",
                color: "var(--espresso)",
                fontSize: 11,
                fontWeight: 700,
                padding: "3px 9px",
                borderRadius: 999,
              }}
            >
              Эрэлттэй
            </span>
          ) : null}
        </div>

        {/* Action icon pills */}
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <button
            type="button"
            aria-label="Хадгалах"
            onClick={() => toggleWishlist(product.id, product.name)}
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "1px solid rgba(33,26,23,0.12)",
              background: saved ? "var(--burgundy)" : "rgba(255,255,255,0.92)",
              color: saved ? "var(--ivory)" : "var(--espresso)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Heart size={15} fill={saved ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            aria-label="Түргэн харах"
            onClick={() => openQuickView(product)}
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "1px solid rgba(33,26,23,0.12)",
              background: "rgba(255,255,255,0.92)",
              color: "var(--espresso)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Eye size={15} />
          </button>
        </div>
      </div>

      <div className="ls-product-body">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 6,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: darkSurface ? "var(--champagne)" : "var(--burgundy)",
          }}
        >
          <span>{product.brandName}</span>
          <span style={{ color: darkSurface ? "rgba(244,239,231,0.65)" : "var(--ink-muted)", fontWeight: 500, letterSpacing: "0.02em", textTransform: "none" }}>
            {product.subCategoryLabel}
          </span>
        </div>

        <Link
          href={`/products/${product.id}`}
          className="ls-product-title"
          style={darkSurface ? { color: "var(--ivory)" } : undefined}
        >
          {product.name}
        </Link>

        <div
          className="ls-product-footer"
          style={darkSurface ? { borderTopColor: "rgba(244,239,231,0.14)" } : undefined}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: darkSurface ? "var(--ivory)" : "var(--espresso)" }}>
              {formatMnt(product.price)}
            </span>
            {product.compareAtPrice && (
              <span
                style={{
                  fontSize: 12,
                  color: darkSurface ? "rgba(244,239,231,0.55)" : "var(--ink-muted)",
                  textDecoration: "line-through",
                }}
              >
                {formatMnt(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              minHeight: 36,
              padding: "7px 13px",
              borderRadius: 999,
              border: "none",
              background: !product.inStock
                ? "rgba(33,26,23,0.18)"
                : darkSurface
                ? "var(--champagne)"
                : "var(--burgundy)",
              color: !product.inStock
                ? "var(--ink-muted)"
                : darkSurface
                ? "var(--espresso)"
                : "var(--ivory)",
              fontSize: 12,
              fontWeight: 700,
              cursor: product.inStock ? "pointer" : "not-allowed",
              whiteSpace: "nowrap",
            }}
          >
            <ShoppingBag size={13} />
            <span>{product.inStock ? "Сагсанд" : "Дууссан"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
