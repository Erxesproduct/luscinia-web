"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, User, Menu, X, Heart, ChevronDown, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { CATALOG } from "@/lib/catalog";
import type { BrandSlug } from "@/lib/types";

const BRAND_SLUGS: BrandSlug[] = ["marvis", "proraso", "tenax", "valobra"];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, openCart, openSearch } = useStore();
  const [megaBrand, setMegaBrand] = useState<BrandSlug | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega = (slug: BrandSlug) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMegaBrand(slug);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMegaBrand(null), 220);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const activeBrand = megaBrand ? CATALOG.brands.find((b) => b.slug === megaBrand) : null;

  return (
    <>
      <header className="ls-header" onMouseLeave={scheduleCloseMega}>
        <div className="ls-container ls-header-inner">
          <Link href="/" className="ls-brand-wordmark" onClick={() => setMobileOpen(false)}>
            <span className="ls-brand-wordmark-main">LUSCINIA</span>
            <span className="ls-brand-wordmark-sub">Italian Grooming Atelier</span>
          </Link>

          <nav className="ls-nav" aria-label="Үндсэн цэс">
            <Link href="/" className="ls-nav-link" data-active={pathname === "/"} onMouseEnter={() => setMegaBrand(null)}>
              Нүүр
            </Link>
            <Link
              href="/products"
              className="ls-nav-link"
              data-active={pathname.startsWith("/products")}
              onMouseEnter={() => setMegaBrand(null)}
            >
              Бүтээгдэхүүн
            </Link>

            {BRAND_SLUGS.map((slug) => {
              const b = CATALOG.brands.find((item) => item.slug === slug);
              const active = pathname === `/brands/${slug}`;
              return (
                <div
                  key={slug}
                  className="ls-mega-wrap"
                  onMouseEnter={() => openMega(slug)}
                >
                  <Link
                    href={`/brands/${slug}`}
                    className="ls-nav-link"
                    data-active={active || megaBrand === slug}
                    style={{ display: "inline-flex", alignItems: "center", gap: 3 }}
                    onClick={() => setMegaBrand(null)}
                  >
                    {b?.name || slug.toUpperCase()}
                    <ChevronDown size={12} style={{ opacity: 0.65 }} />
                  </Link>
                </div>
              );
            })}

            <Link
              href="/articles"
              className="ls-nav-link"
              data-active={pathname.startsWith("/articles")}
              onMouseEnter={() => setMegaBrand(null)}
            >
              Нийтлэл
            </Link>
            <Link
              href="/about"
              className="ls-nav-link"
              data-active={pathname === "/about"}
              onMouseEnter={() => setMegaBrand(null)}
            >
              Бидний тухай
            </Link>
          </nav>

          <div className="ls-header-actions">
            <button
              type="button"
              className="ls-icon-btn"
              onClick={openSearch}
              aria-label="Бүтээгдэхүүн хайх"
            >
              <Search size={17} />
            </button>

            <Link
              href="/wishlist"
              className="ls-icon-btn"
              aria-label="Хадгалсан бүтээгдэхүүн"
              style={{ position: "relative" }}
            >
              <Heart size={17} />
              {wishlist.length > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -3,
                    right: -3,
                    minWidth: 17,
                    height: 17,
                    borderRadius: 999,
                    background: "var(--champagne)",
                    color: "var(--espresso)",
                    fontSize: 11,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    paddingInline: 4,
                  }}
                >
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link href="/orders" className="ls-icon-btn" aria-label="Захиалга ба бүртгэл">
              <User size={17} />
            </Link>

            <button
              type="button"
              className="ls-icon-btn"
              onClick={openCart}
              aria-label="Сагс нээх"
              style={{
                background: cartCount > 0 ? "var(--burgundy)" : undefined,
                borderColor: cartCount > 0 ? "var(--burgundy)" : undefined,
                color: cartCount > 0 ? "var(--ivory)" : undefined,
                paddingInline: cartCount > 0 ? 13 : 10,
              }}
            >
              <ShoppingBag size={17} />
              {cartCount > 0 && <span style={{ fontSize: 12, fontWeight: 700 }}>{cartCount}</span>}
            </button>

            <button
              type="button"
              className="ls-icon-btn ls-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Цэс хаах" : "Цэс нээх"}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Desktop Brand Mega Menu */}
        {activeBrand && (
          <div
            className="ls-mega-panel"
            onMouseEnter={() => openMega(activeBrand.slug)}
            onMouseLeave={scheduleCloseMega}
          >
            <div className="ls-container">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.1fr 1fr 1.2fr",
                  gap: 36,
                  alignItems: "center",
                }}
              >
                <div>
                  <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
                    {activeBrand.origin}
                  </div>
                  <h3 className="ls-display" style={{ fontSize: 38, margin: "8px 0 8px", fontWeight: 500 }}>
                    {activeBrand.name}
                  </h3>
                  <p style={{ fontSize: 14, color: "var(--ink-muted)", margin: "0 0 18px", maxWidth: 320 }}>
                    {activeBrand.mnTagline}
                  </p>
                  <Link
                    href={`/brands/${activeBrand.slug}`}
                    className="ls-btn ls-btn-primary"
                    style={{ minHeight: 38, padding: "8px 18px", fontSize: 12 }}
                    onClick={() => setMegaBrand(null)}
                  >
                    Брэндийн ертөнц үзэх <ArrowRight size={14} />
                  </Link>
                </div>

                <div>
                  <div className="ls-eyebrow" style={{ color: "var(--ink-muted)", marginBottom: 12 }}>
                    Ангилал ({activeBrand.inStockCount} бэлэн бүтээгдэхүүн)
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {activeBrand.subCategories.map((sc) => (
                      <Link
                        key={sc.slug}
                        href={`/products?brand=${activeBrand.slug}&category=${sc.slug}`}
                        onClick={() => setMegaBrand(null)}
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: "var(--espresso)",
                          padding: "6px 0",
                          borderBottom: "1px solid rgba(33,26,23,0.08)",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span>{sc.label}</span>
                        <ArrowRight size={13} style={{ opacity: 0.45 }} />
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/brands/${activeBrand.slug}`}
                  onClick={() => setMegaBrand(null)}
                  style={{
                    display: "block",
                    position: "relative",
                    borderRadius: 12,
                    overflow: "hidden",
                    aspectRatio: "16 / 10",
                    border: "1px solid var(--border-warm)",
                  }}
                >
                  <img
                    src={activeBrand.heroImage}
                    alt={`${activeBrand.name} — ${activeBrand.tagline}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(0deg, rgba(33,26,23,0.68) 0%, transparent 60%)",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: 16,
                    }}
                  >
                    <span className="ls-eyebrow" style={{ color: "var(--ivory)" }}>
                      {activeBrand.tagline}
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            top: 62,
            zIndex: 58,
            background: "var(--ivory)",
            overflowY: "auto",
            padding: "20px 20px 40px",
            borderTop: "1px solid var(--border-warm)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {[
              { href: "/", label: "Нүүр" },
              { href: "/products", label: "Бүх бүтээгдэхүүн" },
              { href: "/brands/marvis", label: "MARVIS — The Art of the Smile" },
              { href: "/brands/proraso", label: "PRORASO — The Barber Tradition" },
              { href: "/brands/tenax", label: "TENAX — The Modern Gentleman" },
              { href: "/brands/valobra", label: "VALOBRA — The Art of Soap" },
              { href: "/articles", label: "Нийтлэл" },
              { href: "/delivery", label: "Хүргэлт ба төлбөр" },
              { href: "/about", label: "Бидний тухай" },
              { href: "/orders", label: "Миний захиалгууд" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "13px 4px",
                  fontSize: 15,
                  fontWeight: 600,
                  borderBottom: "1px solid var(--border-warm)",
                  color: pathname === item.href ? "var(--burgundy)" : "var(--espresso)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>{item.label}</span>
                <ArrowRight size={15} style={{ opacity: 0.4 }} />
              </Link>
            ))}
          </div>

          <div
            style={{
              marginTop: 24,
              padding: 16,
              background: "var(--ivory-soft)",
              borderRadius: 10,
              border: "1px solid var(--border-warm)",
              fontSize: 13,
              color: "var(--ink-muted)",
            }}
          >
            <div style={{ fontWeight: 700, color: "var(--espresso)", marginBottom: 4 }}>
              Албан ёсны холбоо барих
            </div>
            <div>Утас: {CATALOG.shop.phone}</div>
            <div>Имэйл: {CATALOG.shop.email}</div>
            <div style={{ marginTop: 4 }}>{CATALOG.shop.address}</div>
          </div>
        </div>
      )}
    </>
  );
}
