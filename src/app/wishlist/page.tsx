"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { CATALOG } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = CATALOG.products.filter((p) => wishlist.includes(p.id));

  return (
    <section className="ls-section" style={{ paddingTop: 48 }}>
      <div className="ls-container">
        <div style={{ marginBottom: 28 }}>
          <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>ХАДГАЛСАН ЖАГСААЛТ</div>
          <h1 className="ls-display" style={{ fontSize: 44, margin: "8px 0 0", fontWeight: 500 }}>
            Таны хадгалсан бүтээгдэхүүн ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="ls-card" style={{ padding: "56px 24px", textAlign: "center" }}>
            <Heart size={36} style={{ color: "var(--champagne)", margin: "0 auto 12px" }} />
            <h2 className="ls-display" style={{ fontSize: 28, margin: "0 0 8px" }}>
              Хадгалсан бүтээгдэхүүн алга байна
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 14, marginBottom: 22 }}>
              Таалагдсан бүтээгдэхүүнийхээ зүрхэн дээр дарж дараа захиалахаар хадгалаарай.
            </p>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүтээгдэхүүн үзэх <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="ls-grid-4">
            {savedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
