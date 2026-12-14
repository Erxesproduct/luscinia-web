import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { CATALOG, formatMnt, getArticles, getProductsByBrand } from "@/lib/catalog";
import { MarvisFlavorDiscovery } from "@/components/MarvisFlavorDiscovery";
import { RoutineFinder } from "@/components/RoutineFinder";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const marvisStock = getProductsByBrand("marvis", true);
  const prorasoStock = getProductsByBrand("proraso", true);
  const tenaxStock = getProductsByBrand("tenax", true);
  const valobraStock = getProductsByBrand("valobra", true);

  // Representative real product thumbnails for the 4 Essential Grooming Needs strip
  const needMarvisImg =
    marvisStock.find((p) => p.flavorKey === "classic-strong-mint")?.thumbnail || marvisStock[0]?.thumbnail;
  const needProrasoImg =
    prorasoStock.find((p) => /brush|shavette|cream/i.test(p.name))?.thumbnail || prorasoStock[0]?.thumbnail;
  const needTenaxImg =
    tenaxStock.find((p) => /matte/i.test(p.name))?.thumbnail || tenaxStock[0]?.thumbnail;
  const needValobraImg =
    valobraStock.find((p) => /classiche/i.test(p.name))?.thumbnail || valobraStock[0]?.thumbnail;

  // Distinct brand spotlight picks (non-overlapping with the 4-brand bestsellers below!)
  const prorasoPicks = [
    prorasoStock.find((p) => p.id === 434427), // Shavette X1
    prorasoStock.find((p) => p.id === 434257), // Professional Shaving Mug
    prorasoStock.find((p) => p.id === 953255), // Beard Kit Refreshing x3
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const tenaxPicks = [
    tenaxStock.find((p) => p.id === 330283), // Pomade Matte Base 125ml
    tenaxStock.find((p) => p.id === 330287), // Gel Super Hold 100ml
    tenaxStock.find((p) => p.id === 330285), // Pomade Strong Base 125ml
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Valobra 5 individual artisan soaps for apothecary shelf
  const valobraSoaps = valobraStock.filter((p) => p.subCategorySlug === "soap").slice(0, 5);

  // Track IDs already spotlighted in brand sections so Featured Bestsellers has ZERO repetition
  const usedInBrandSections = new Set<number>([
    ...prorasoPicks.map((p) => p.id),
    ...tenaxPicks.map((p) => p.id),
    ...valobraSoaps.map((p) => p.id),
  ]);

  // Balanced 4-Brand Bestsellers (2 MARVIS + 2 PRORASO + 2 TENAX + 2 VALOBRA — strictly unique!)
  const bestMarvis = [
    marvisStock.find((p) => p.subCategorySlug === "gift-sets"),
    marvisStock.find((p) => p.subCategorySlug === "toothbrushes"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const bestProraso = prorasoStock
    .filter((p) => !usedInBrandSections.has(p.id) && (p.discountPercent > 0 || p.isBestseller))
    .slice(0, 2);

  const bestTenax = tenaxStock.filter((p) => !usedInBrandSections.has(p.id)).slice(0, 2);
  const bestValobra = valobraStock.filter((p) => !usedInBrandSections.has(p.id)).slice(0, 2);

  const balancedBestsellers = [...bestMarvis, ...bestProraso, ...bestTenax, ...bestValobra];
  const routineExcludeIds = [
    ...balancedBestsellers.map((p) => p.id),
    ...Array.from(usedInBrandSections),
  ];

  // Current / useful journal articles only (no expired holiday promos)
  const articles = getArticles(false);
  const leadArticle = articles[0];
  const secondaryArticles = articles.slice(1, 5);

  return (
    <>
      {/* 1. HERO — PRODUCT-LED GENTLEMAN CAMPAIGN */}
      <section className="ls-hero">
        <img
          src="/images/scenes/hero-gentleman-desktop.webp"
          alt="The Gentleman's Daily Ritual — Italian grooming essentials and gentleman morning ritual"
          className="ls-hero-bg"
        />
        <div className="ls-hero-scrim" />

        {/* Dedicated mobile crop: man + all 4 foreground grooming essentials clearly visible above headline */}
        <div className="ls-hero-mobile-media">
          <img
            src="/images/scenes/hero-gentleman-mobile.webp"
            alt="The Gentleman's Daily Ritual — Marvis, Proraso, Tenax, Valobra essentials"
          />
        </div>

        <div className="ls-container">
          <div className="ls-hero-content">
            <div className="ls-eyebrow" style={{ color: "var(--champagne)" }}>
              LUSCINIA · ITALIAN GROOMING ATELIER
            </div>
            <h1 className="ls-display ls-hero-title">THE GENTLEMAN&apos;S DAILY RITUAL.</h1>
            <p className="ls-hero-sub">
              Өдөр тутмын арчилгаанаас өөрийн хэв маягийг бүтээ.
            </p>
            <div className="ls-hero-actions">
              <Link href="/products" className="ls-btn ls-btn-champagne">
                АРЧИЛГААНЫ БҮТЭЭГДЭХҮҮН <ArrowRight size={15} />
              </Link>
              <a href="#four-needs" className="ls-btn ls-btn-outline-light">
                БРЭНДҮҮДТЭЙ ТАНИЛЦАХ
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FOUR ESSENTIAL GROOMING NEEDS */}
      <section
        id="four-needs"
        style={{
          background: "var(--ivory)",
          paddingBlock: 52,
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
              gap: 12,
              marginBottom: 24,
            }}
          >
            <div>
              <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
                ОРЧИН ҮЕИЙН ЭРЧҮҮДИЙН 4 ҮНДСЭН АРЧИЛГАА
              </div>
              <h2 className="ls-display" style={{ fontSize: "clamp(28px, 3.4vw, 40px)", margin: "6px 0 0", fontWeight: 500 }}>
                Өдөр тутмын цогц сонголт
              </h2>
            </div>
            <Link href="/products" style={{ fontSize: 13, fontWeight: 700, color: "var(--burgundy)", display: "inline-flex", alignItems: "center", gap: 6 }}>
              Бүх {CATALOG.stats.inStockProducts} бэлэн бүтээгдэхүүн <ArrowRight size={14} />
            </Link>
          </div>

          <div className="ls-needs-grid">
            {[
              {
                num: "01",
                brand: "MARVIS",
                pillar: "ORAL CARE",
                mnTitle: "Амны хөндийн арчилгаа",
                desc: "Өдөр тутмын шүдний оо, ам зайлагч, сойз ба амтны цуглуулга.",
                href: "/brands/marvis",
                img: needMarvisImg,
                accent: "#571C2A",
              },
              {
                num: "02",
                brand: "PRORASO",
                pillar: "SHAVING & BEARD",
                mnTitle: "Сахал хусалт & арчилгаа",
                desc: "Сахлын тос, хөөс, сахал шампунь, тос, сахлын дараах арчилгаа.",
                href: "/brands/proraso",
                img: needProrasoImg,
                accent: "#243B32",
              },
              {
                num: "03",
                brand: "TENAX",
                pillar: "HAIR STYLING",
                mnTitle: "Үс засалт & хэв маяг",
                desc: "Помад, үсний гел, матт болон хүчтэй барилттай бүтээгдэхүүн.",
                href: "/brands/tenax",
                img: needTenaxImg,
                accent: "#242424",
              },
              {
                num: "04",
                brand: "VALOBRA",
                pillar: "SOAP & GIFTING",
                mnTitle: "Саван & бэлгийн сонголт",
                desc: "Италийн гар хийцийн саван, цуглуулга ба тансаг бэлгийн багц.",
                href: "/brands/valobra",
                img: needValobraImg,
                accent: "#7A6242",
              },
            ].map((need) => (
              <Link key={need.brand} href={need.href} className="ls-need-card">
                <div
                  style={{
                    background: "var(--ivory-soft)",
                    padding: 18,
                    aspectRatio: "4 / 3",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    borderBottom: "1px solid var(--border-warm)",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 12,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: need.accent,
                    }}
                  >
                    {need.num} · {need.pillar}
                  </span>
                  <img
                    src={need.img}
                    alt={`${need.brand} — ${need.mnTitle}`}
                    style={{ width: "80%", height: "80%", objectFit: "contain" }}
                  />
                </div>
                <div style={{ padding: "16px 16px 18px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <div className="ls-display" style={{ fontSize: 23, fontWeight: 600, letterSpacing: "0.08em", color: need.accent }}>
                    {need.brand}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginTop: 3, color: "var(--espresso)" }}>
                    {need.mnTitle}
                  </div>
                  <p style={{ fontSize: 12.5, color: "var(--ink-muted)", margin: "6px 0 12px", lineHeight: 1.55 }}>
                    {need.desc}
                  </p>
                  <span style={{ marginTop: "auto", fontSize: 12, fontWeight: 700, color: need.accent, display: "inline-flex", alignItems: "center", gap: 5 }}>
                    Үзэх <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MARVIS — COLORFUL ITALIAN EDITORIAL CAMPAIGN */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--burgundy) 0%, var(--burgundy-deep) 100%)",
          color: "var(--ivory)",
          paddingBlock: 76,
        }}
      >
        <div className="ls-container">
          <div className="ls-grid-asymmetric-60-40">
            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                border: "1px solid rgba(232,213,207,0.28)",
                boxShadow: "0 28px 66px rgba(0,0,0,0.34)",
                background: "var(--blush)",
              }}
            >
              <img
                src="/images/scenes/marvis-garden.webp"
                alt="MARVIS Garden Collection — Editorial Italian Oral Care"
                style={{ width: "100%", aspectRatio: "5 / 4", objectFit: "cover" }}
              />
            </div>

            <div style={{ minWidth: 0 }}>
              <div className="ls-eyebrow" style={{ color: "var(--blush)" }}>
                01 · ФЛОРЕНЦ, ИТАЛИ · 1958 ОНООС
              </div>
              <h2
                className="ls-display"
                style={{
                  fontSize: "clamp(42px, 5vw, 68px)",
                  margin: "12px 0 6px",
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                }}
              >
                MARVIS
              </h2>
              <div className="ls-display" style={{ fontSize: 23, fontStyle: "italic", color: "var(--champagne)", marginBottom: 18 }}>
                The Art of the Smile
              </div>
              <p style={{ fontSize: 15.5, lineHeight: 1.8, color: "rgba(244, 239, 231, 0.9)", margin: "0 0 24px" }}>
                Өдөр тутмын амны хөндийн арчилгааг өнгө, үнэр, амтны урлаг болгон хувиргасан Италийн
                домогт брэнд. Доорх амтны цуглуулгаас өөрт тохирох амт, хэмжээгээ шууд сонгоорой.
              </p>

              <div style={{ display: "flex", gap: 22, flexWrap: "wrap", paddingBlock: 16, borderTop: "1px solid rgba(244,239,231,0.18)", borderBottom: "1px solid rgba(244,239,231,0.18)", marginBottom: 26 }}>
                <div>
                  <div className="ls-display" style={{ fontSize: 30, color: "var(--champagne)", fontWeight: 600 }}>14</div>
                  <div style={{ fontSize: 12, color: "var(--blush)" }}>Бэлэн амт</div>
                </div>
                <div>
                  <div className="ls-display" style={{ fontSize: 30, color: "var(--champagne)", fontWeight: 600 }}>
                    {marvisStock.length}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--blush)" }}>Захиалах боломжтой бүтээгдэхүүн</div>
                </div>
                <div>
                  <div className="ls-display" style={{ fontSize: 30, color: "var(--champagne)", fontWeight: 600 }}>100%</div>
                  <div style={{ fontSize: 12, color: "var(--blush)" }}>Албан ёсны Итали</div>
                </div>
              </div>

              <Link href="/brands/marvis" className="ls-btn ls-btn-champagne">
                MARVIS бүрэн цуглуулга <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MARVIS FLAVOR DISCOVERY (CONNECTED TO REAL AVAILABLE VS COLLECTION CATALOG) */}
      <MarvisFlavorDiscovery />

      {/* 5. PRORASO — AUTHENTIC ITALIAN BARBER ATMOSPHERE (ASYMMETRIC EDITORIAL LAYOUT) */}
      <section style={{ background: "var(--forest)", color: "var(--ivory)", paddingBlock: 86 }}>
        <div className="ls-container">
          <div className="ls-grid-asymmetric-40-60" style={{ alignItems: "start" }}>
            <div style={{ minWidth: 0 }}>
              <div className="ls-eyebrow" style={{ color: "var(--champagne)" }}>
                02 · ФЛОРЕНЦ, ИТАЛИ · 1948 ОНООС
              </div>
              <h2
                className="ls-display"
                style={{
                  fontSize: "clamp(42px, 5vw, 64px)",
                  margin: "12px 0 6px",
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                }}
              >
                PRORASO
              </h2>
              <div className="ls-display" style={{ fontSize: 22, fontStyle: "italic", color: "var(--champagne)", marginBottom: 16 }}>
                The Barber Tradition
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.78, color: "rgba(244, 239, 231, 0.86)", margin: "0 0 24px" }}>
                Италийн уламжлалт барбер салоны соёлыг гэрийн арчилгаанд авчирсан сонгодог сахлын
                хөөс, саван, сойз, сахал арчилгааны тос болон мэргэжлийн багцууд.
              </p>

              {/* 3-Step Barber Ritual */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10, marginBottom: 24 }}>
                {[
                  { step: "01", title: "Бэлтгэл", desc: "Сахал зөөлрүүлэх" },
                  { step: "02", title: "Хусалт", desc: "Хөөс, саван, сойз" },
                  { step: "03", title: "Арчилгаа", desc: "Бальзам ба тос" },
                ].map((r) => (
                  <div
                    key={r.step}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: "1px solid rgba(199, 168, 120, 0.28)",
                      background: "rgba(255,255,255,0.04)",
                    }}
                  >
                    <div className="ls-eyebrow" style={{ color: "var(--champagne)" }}>{r.step}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: "rgba(244,239,231,0.72)", marginTop: 2 }}>{r.desc}</div>
                  </div>
                ))}
              </div>

              {/* Curated Barber Horizontal Picks (distinct from 4-col grid!) */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 26 }}>
                {prorasoPicks.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "62px minmax(0, 1fr) auto",
                      gap: 14,
                      alignItems: "center",
                      padding: "11px 14px",
                      borderRadius: 12,
                      background: "rgba(244, 239, 231, 0.06)",
                      border: "1px solid rgba(199, 168, 120, 0.22)",
                    }}
                  >
                    <img
                      src={p.thumbnail}
                      alt={p.name}
                      style={{ width: 62, height: 62, objectFit: "contain", background: "#ffffff", borderRadius: 8, padding: 5 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--champagne)", letterSpacing: "0.08em" }}>
                        {p.subCategoryLabel}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ivory)" }}>{p.name}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 14.5, fontWeight: 700, color: "var(--champagne)" }}>{formatMnt(p.price)}</div>
                      {p.compareAtPrice && (
                        <div style={{ fontSize: 11.5, textDecoration: "line-through", opacity: 0.6 }}>
                          {formatMnt(p.compareAtPrice)}
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>

              <Link href="/brands/proraso" className="ls-btn ls-btn-champagne">
                PRORASO ({prorasoStock.length} бэлэн) <ArrowRight size={15} />
              </Link>
            </div>

            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                border: "1px solid rgba(199,168,120,0.3)",
                boxShadow: "0 28px 64px rgba(0,0,0,0.34)",
              }}
            >
              <img
                src="/images/scenes/proraso-barber.webp"
                alt="PRORASO Italian Barber Shaving Cream and Brush"
                style={{ width: "100%", aspectRatio: "4 / 4", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. TENAX — BOLD GRAPHITE MODERN GENTLEMAN SHOWCASE */}
      <section
        style={{
          background: "linear-gradient(180deg, var(--charcoal) 0%, var(--charcoal-deep) 100%)",
          color: "var(--ivory)",
          paddingBlock: 84,
          borderTop: "1px solid rgba(244,239,231,0.1)",
        }}
      >
        <div className="ls-container">
          <div className="ls-grid-asymmetric-60-40">
            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.14)",
                boxShadow: "0 28px 64px rgba(0,0,0,0.45)",
              }}
            >
              <img
                src="/images/scenes/atelier-flatlay.webp"
                alt="TENAX Modern Gentleman Hair Styling Atelier"
                style={{ width: "100%", aspectRatio: "16 / 11", objectFit: "cover" }}
              />
            </div>

            <div style={{ minWidth: 0 }}>
              <div className="ls-eyebrow" style={{ color: "#b9bec7" }}>
                03 · ОРЧИН ҮЕИЙН ЭРЧҮҮДИЙН ҮС ЗАСАЛТ
              </div>
              <h2
                className="ls-display"
                style={{
                  fontSize: "clamp(42px, 5vw, 66px)",
                  margin: "10px 0 6px",
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                }}
              >
                TENAX
              </h2>
              <div className="ls-display" style={{ fontSize: 22, fontStyle: "italic", color: "var(--champagne)", marginBottom: 16 }}>
                The Modern Gentleman
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(244, 239, 231, 0.8)", margin: "0 0 24px" }}>
                Proraso-г бүтээгч Италийн Ludovico Martelli үйлдвэрийн үс засалтын шугам — хүчтэй
                барилт, цэвэр хэлбэр, матт болон гялалзсан сонголтууд.
              </p>

              {/* Sleek numbered dark styling roster */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 26 }}>
                {tenaxPicks.map((p, idx) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "34px 58px minmax(0, 1fr) auto",
                      gap: 12,
                      alignItems: "center",
                      padding: "12px 14px",
                      borderRadius: 10,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    <span className="ls-display" style={{ fontSize: 22, color: "var(--champagne)" }}>
                      0{idx + 1}
                    </span>
                    <img
                      src={p.thumbnail}
                      alt={p.name}
                      style={{ width: 58, height: 58, objectFit: "contain", background: "#ffffff", borderRadius: 8, padding: 4 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ivory)" }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: "#b9bec7" }}>{p.subCategoryLabel}</div>
                    </div>
                    <strong style={{ fontSize: 14.5, color: "var(--ivory)", whiteSpace: "nowrap" }}>
                      {formatMnt(p.price)}
                    </strong>
                  </Link>
                ))}
              </div>

              <Link href="/brands/tenax" className="ls-btn ls-btn-outline-light">
                TENAX бүх бүтээгдэхүүн <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VALOBRA — ARTISAN SOAP & GIFTING STORY */}
      <section
        style={{
          background: "linear-gradient(180deg, var(--beige) 0%, var(--ivory) 100%)",
          color: "var(--espresso)",
          paddingBlock: 86,
        }}
      >
        <div className="ls-container">
          <div className="ls-grid-asymmetric-40-60" style={{ marginBottom: 38 }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: 18,
                border: "1px solid var(--border-warm)",
                padding: 20,
                boxShadow: "var(--shadow-editorial)",
              }}
            >
              <img
                src="/images/scenes/valobra-giftbox.webp"
                alt="VALOBRA Le Classiche 1903 — Italian Artisan Soap Gift Box"
                style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "contain" }}
              />
            </div>

            <div style={{ minWidth: 0 }}>
              <div className="ls-eyebrow" style={{ color: "var(--forest)" }}>
                04 · ГЕНУЯ, ИТАЛИ · 1903 ОНООС
              </div>
              <h2
                className="ls-display"
                style={{
                  fontSize: "clamp(40px, 4.8vw, 62px)",
                  margin: "10px 0 6px",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                }}
              >
                VALOBRA
              </h2>
              <div className="ls-display" style={{ fontSize: 22, fontStyle: "italic", color: "var(--forest)", marginBottom: 16 }}>
                The Art of Soap
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.78, color: "var(--ink-muted)", margin: "0 0 24px" }}>
                1903 оноос хойш Италийн Генуя хотод гар аргаар урласан ботаник саван ба бэлгийн
                хайрцгууд. Доорх 5 сонгодог үнэрт савангаас дангаар нь болон багцаар сонгоорой.
              </p>
              <Link href="/brands/valobra" className="ls-btn ls-btn-forest">
                VALOBRA саван & бэлгийн хайрцаг <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* 5-item Apothecary Soap Shelf (unique to Valobra!) */}
          <div className="ls-valobra-shelf">
            {valobraSoaps.map((soap) => (
              <Link
                key={soap.id}
                href={`/products/${soap.id}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  background: "#ffffff",
                  border: "1px solid var(--border-warm)",
                  borderRadius: 12,
                  padding: 14,
                  textAlign: "center",
                }}
              >
                <div style={{ aspectRatio: "1 / 1", display: "flex", alignItems: "center", justifyContent: "center", padding: 8, marginBottom: 10, background: "var(--ivory-soft)", borderRadius: 8 }}>
                  <img src={soap.thumbnail} alt={soap.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                </div>
                <div className="ls-eyebrow" style={{ color: "var(--forest)", marginBottom: 4 }}>VALOBRA</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--espresso)", marginBottom: 4 }}>{soap.name}</div>
                <div style={{ marginTop: "auto", fontSize: 14, fontWeight: 700, color: "var(--burgundy)" }}>
                  {formatMnt(soap.price)}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GROOMING ROUTINE FINDER */}
      <RoutineFinder excludeIds={routineExcludeIds} />

      {/* 9. BALANCED FOUR-BRAND BESTSELLERS (ZERO PRODUCT REPETITION) */}
      <section className="ls-section" style={{ background: "var(--ivory)" }}>
        <div className="ls-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: 30,
            }}
          >
            <div>
              <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
                ДӨРВӨН БРЭНДИЙН ОНЦЛОХ СОНГОЛТ
              </div>
              <h2 className="ls-display" style={{ fontSize: "clamp(32px, 4vw, 48px)", margin: "8px 0 0", fontWeight: 500 }}>
                Эрэлттэй болон бэлгийн цуглуулга
              </h2>
            </div>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүх бүтээгдэхүүн ({CATALOG.stats.totalProducts}) <ArrowRight size={15} />
            </Link>
          </div>

          <div className="ls-grid-4">
            {balancedBestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. EDITORIAL JOURNAL — THE ART OF GROOMING (CURRENT & TIMELESS ARTICLES ONLY) */}
      <section
        className="ls-section"
        style={{
          background: "var(--ivory-soft)",
          borderTop: "1px solid var(--border-warm)",
        }}
      >
        <div className="ls-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 18,
              marginBottom: 34,
            }}
          >
            <div>
              <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
                JOURNAL & OFFICIAL SOCIAL CHANNELS
              </div>
              <h2 className="ls-display" style={{ fontSize: "clamp(36px, 4.4vw, 54px)", margin: "8px 0 0", fontWeight: 500 }}>
                THE ART OF GROOMING.
              </h2>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/articles" className="ls-btn ls-btn-outline-dark" style={{ minHeight: 40, padding: "8px 18px" }}>
                Бүх нийтлэл ({articles.length}) <ArrowRight size={14} />
              </Link>
              <a
                href={CATALOG.shop.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="ls-btn ls-btn-primary"
                style={{ minHeight: 40, padding: "8px 18px" }}
              >
                @marvis_mongolia <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {leadArticle && (
            <div className="ls-grid-asymmetric-60-40" style={{ alignItems: "stretch", marginBottom: 28 }}>
              <Link href={`/articles/${leadArticle.id}`} className="ls-card" style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ aspectRatio: "16 / 10", overflow: "hidden", background: "var(--beige)" }}>
                  <img
                    src={leadArticle.image}
                    alt={leadArticle.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: 26, flex: 1, display: "flex", flexDirection: "column" }}>
                  <div className="ls-eyebrow" style={{ color: "var(--burgundy)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <ShieldCheck size={13} /> {leadArticle.categoryLabel || "Албан ёсны мэдээлэл"}
                  </div>
                  <h3 className="ls-display" style={{ fontSize: 30, margin: "10px 0 10px", fontWeight: 500 }}>
                    {leadArticle.title}
                  </h3>
                  <p style={{ fontSize: 14.5, color: "var(--ink-muted)", margin: "0 0 18px", lineHeight: 1.7 }}>
                    {leadArticle.summary}
                  </p>
                  <span style={{ marginTop: "auto", fontSize: 13, fontWeight: 700, color: "var(--burgundy)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                    Нийтлэл унших <ArrowRight size={14} />
                  </span>
                </div>
              </Link>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {secondaryArticles.map((art) => (
                  <Link
                    key={art.id}
                    href={`/articles/${art.id}`}
                    className="ls-card"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "110px minmax(0, 1fr)",
                      gap: 16,
                      padding: 12,
                      alignItems: "center",
                    }}
                  >
                    <img
                      src={art.image}
                      alt={art.title}
                      style={{ width: 110, height: 88, objectFit: "cover", borderRadius: 8 }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--burgundy)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        {art.categoryLabel || "Luscinia Journal"}
                      </div>
                      <h4 style={{ margin: "4px 0 4px", fontSize: 15, fontWeight: 700, lineHeight: 1.35 }}>
                        {art.title}
                      </h4>
                      <div style={{ fontSize: 12.5, color: "var(--ink-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {art.summary}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Official Social Channels Bar */}
          <div
            style={{
              padding: "22px 26px",
              borderRadius: 14,
              background: "var(--espresso)",
              color: "var(--ivory)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <div className="ls-eyebrow" style={{ color: "var(--champagne)" }}>Албан ёсны сошиал сувгууд</div>
              <div style={{ fontSize: 15, marginTop: 4 }}>
                Шинэ амт, бэлгийн багц, албан ёсны мэдээллийг Luscinia-ийн хуудсуудаас дагаарай.
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a
                href={CATALOG.shop.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="ls-btn ls-btn-champagne"
                style={{ minHeight: 40, padding: "8px 18px" }}
              >
                Facebook · Marvis.Mongolia <ExternalLink size={13} />
              </a>
              <a
                href={CATALOG.shop.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="ls-btn ls-btn-outline-light"
                style={{ minHeight: 40, padding: "8px 18px" }}
              >
                Instagram · @marvis_mongolia <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
