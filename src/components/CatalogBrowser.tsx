"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import type { BrandSlug } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface CatalogBrowserProps {
  lockedBrand?: BrandSlug;
}

export function CatalogBrowser({ lockedBrand }: CatalogBrowserProps) {
  const searchParams = useSearchParams();
  const initialBrand = lockedBrand || (searchParams.get("brand") as BrandSlug | null) || "all";
  const initialCat = searchParams.get("category") || "all";
  const initialFlavor = searchParams.get("flavor") || "all";

  const [brand, setBrand] = useState<string>(initialBrand);
  const [category, setCategory] = useState<string>(initialCat);
  const [flavor, setFlavor] = useState<string>(initialFlavor);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(true);
  const [query, setQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc" | "discount">("featured");

  const activeBrand = lockedBrand || brand;

  const subCategories = useMemo(() => {
    if (activeBrand === "all") {
      const seen = new Map<string, string>();
      for (const b of CATALOG.brands) {
        for (const sc of b.subCategories) seen.set(sc.slug, sc.label);
      }
      return Array.from(seen.entries()).map(([slug, label]) => ({ slug, label }));
    }
    const found = CATALOG.brands.find((b) => b.slug === activeBrand);
    return found ? found.subCategories : [];
  }, [activeBrand]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = CATALOG.products.filter((p) => {
      if (activeBrand !== "all" && p.brandSlug !== activeBrand) return false;
      if (category !== "all" && p.subCategorySlug !== category) return false;
      if (flavor !== "all" && p.flavorKey !== flavor) return false;
      if (onlyInStock && !p.inStock) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brandName.toLowerCase().includes(q) &&
        !p.subCategoryLabel.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price_asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "discount") return [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    return list;
  }, [activeBrand, category, flavor, onlyInStock, query, sortBy]);

  const clearFilters = () => {
    if (!lockedBrand) setBrand("all");
    setCategory("all");
    setFlavor("all");
    setQuery("");
    setSortBy("featured");
  };

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="ls-card ls-filter-toolbar">
        <div className="ls-filter-grid">
          <div className="ls-filter-field ls-filter-search">
            <label htmlFor="catalog-search" className="ls-filter-label">
              Хайлт
            </label>
            <div style={{ position: "relative" }}>
              <Search
                size={16}
                style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: "var(--burgundy)" }}
              />
              <input
                id="catalog-search"
                type="text"
                className="ls-input"
                style={{ paddingLeft: 38 }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Нэр, амт эсвэл төрлөөр хайх..."
              />
            </div>
          </div>

          <div className="ls-filter-field">
            <label htmlFor="catalog-category" className="ls-filter-label">
              Ангилал
            </label>
            <select
              id="catalog-category"
              className="ls-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Ангиллаар шүүх"
            >
              <option value="all">Бүх ангилал</option>
              {subCategories.map((sc) => (
                <option key={sc.slug} value={sc.slug}>
                  {sc.label}
                </option>
              ))}
            </select>
          </div>

          <div className="ls-filter-field">
            <label htmlFor="catalog-sort" className="ls-filter-label">
              Эрэмбэлэх
            </label>
            <select
              id="catalog-sort"
              className="ls-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Эрэмбэлэх"
            >
              <option value="featured">Онцлох</option>
              <option value="price_asc">Үнэ: Бага → Их</option>
              <option value="price_desc">Үнэ: Их → Бага</option>
              <option value="discount">Хямдралтай</option>
            </select>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          {!lockedBrand && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <button
                type="button"
                onClick={() => {
                  setBrand("all");
                  setCategory("all");
                  setFlavor("all");
                }}
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  border: "1px solid var(--border-warm)",
                  background: activeBrand === "all" ? "var(--burgundy)" : "#ffffff",
                  color: activeBrand === "all" ? "var(--ivory)" : "var(--espresso)",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Бүгд ({CATALOG.stats.totalProducts})
              </button>
              {CATALOG.brands.map((b) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => {
                    setBrand(b.slug);
                    setCategory("all");
                    setFlavor("all");
                  }}
                  style={{
                    padding: "7px 14px",
                    borderRadius: 999,
                    border: "1px solid var(--border-warm)",
                    background: activeBrand === b.slug ? "var(--burgundy)" : "#ffffff",
                    color: activeBrand === b.slug ? "var(--ivory)" : "var(--espresso)",
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {b.name} ({onlyInStock ? b.inStockCount : b.totalCount})
                </button>
              ))}
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginLeft: "auto" }}>
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                style={{ accentColor: "var(--burgundy)", width: 16, height: 16 }}
              />
              <span>Зөвхөн бэлэн бүтээгдэхүүн</span>
            </label>

            <span style={{ fontSize: 13, color: "var(--ink-muted)", display: "inline-flex", alignItems: "center", gap: 5 }}>
              <SlidersHorizontal size={13} />
              <strong>{filtered.length}</strong> бүтээгдэхүүн
            </span>

            {(category !== "all" || flavor !== "all" || query || (!lockedBrand && brand !== "all")) && (
              <button
                type="button"
                onClick={clearFilters}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "var(--burgundy)",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <X size={13} /> Цэвэрлэх
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="ls-card" style={{ padding: "56px 24px", textAlign: "center" }}>
          <h3 className="ls-display" style={{ fontSize: 28, margin: "0 0 8px" }}>
            Тохирох бүтээгдэхүүн олдсонгүй
          </h3>
          <p style={{ color: "var(--ink-muted)", fontSize: 14, marginBottom: 20 }}>
            Шүүлтүүрээ өөрчилж эсвэл дууссан бүтээгдэхүүнийг хамт харах сонголтыг идэвхжүүлж үзээрэй.
          </p>
          <button type="button" className="ls-btn ls-btn-primary" onClick={clearFilters}>
            Шүүлтүүр цэвэрлэх
          </button>
        </div>
      ) : (
        <div className="ls-grid-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
