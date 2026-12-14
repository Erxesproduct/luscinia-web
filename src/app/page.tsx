import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { CATALOG, formatMnt, getArticles, getProductsByBrand } from "@/lib/catalog";
import { MarvisFlavorDiscovery } from "@/components/MarvisFlavorDiscovery";
import { RoutineFinder } from "@/components/RoutineFinder";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const marvisFeatured = getProductsByBrand("marvis", true).slice(0, 3);
  const prorasoFeatured = getProductsByBrand("proraso", true).slice(0, 4);
  const tenaxFeatured = getProductsByBrand("tenax", true).slice(0, 4);
  const valobraFeatured = getProductsByBrand("valobra", true).slice(0, 4);
  const curatedDiscovery = CATALOG.products.filter((p) => p.inStock && (p.isBestseller || p.discountPercent > 0)).slice(0, 8);
  const articles = getArticles();
  const leadArticle = articles.find((a) => /хуурамч|garden/i.test(a.title)) || articles[0];
  const secondaryArticles = articles.filter((a) => a.id !== leadArticle?.id).slice(0, 4);

  return (
    <>
      {/* 1. HERO — THE ITALIAN GROOMING EXPERIENCE */}
      <section className="ls-hero">
        <img
          src="/images/scenes/hero-luscinia.webp"
          alt="Luscinia Italian Grooming Atelier — Burgundy marble countertop with grooming essentials"
          className="ls-hero-bg"
        />
        <div className="ls-hero-scrim" />
        <div className="ls-container">
          <div className="ls-hero-content">
            <div className="ls-eyebrow" style={{ color: "var(--champagne)" }}>
              LUSCINIA · ITALIAN GROOMING ATELIER
            </div>
            <h1 className="ls-display ls-hero-title">THE ART OF EVERYDAY RITUAL.</h1>
            <p className="ls-hero-sub">
              Өдөр тутмын арчилгааг Италийн хэв маяг, чанар, мэдрэмжээр.
            </p>
            <div className="ls-hero-actions">
              <Link href="/products" className="ls-btn ls-btn-champagne">
                БҮХ БҮТЭЭГДЭХҮҮН <ArrowRight size={15} />
              </Link>
              <a href="#brand-worlds" className="ls-btn ls-btn-outline-light">
                БРЭНДҮҮДТЭЙ ТАНИЛЦАХ
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Brand Ribbon */}
      <div
        id="brand-worlds"
        style={{
          background: "var(--espresso)",
          color: "var(--ivory)",
          borderBottom: "1px solid rgba(199,168,120,0.22)",
          paddingBlock: 18,
        }}
      >
        <div
          className="ls-container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <span className="ls-eyebrow" style={{ color: "var(--champagne)" }}>
            Албан ёсны Итали брэндүүд
          </span>
          <div style={{ display: "flex", gap: 26, flexWrap: "wrap", alignItems: "center" }}>
            {CATALOG.brands.map((b) => (
              <Link
                key={b.slug}
                href={`/brands/${b.slug}`}
                className="ls-display"
                style={{
                  fontSize: 20,
                  letterSpacing: "0.18em",
                  color: "var(--ivory)",
                  fontWeight: 500,
                }}
              >
                {b.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* 2. MARVIS — FULL-WIDTH EDITORIAL COLOR CAMPAIGN */}
      <section
        style={{
          background: "linear-gradient(135deg, var(--burgundy) 0%, var(--burgundy-deep) 100%)",
          color: "var(--ivory)",
          paddingBlock: 84,
        }}
      >
        <div className="ls-container">
          <div className="ls-grid-asymmetric-60-40">
            <div style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: 18,
                  overflow: "hidden",
                  border: "1px solid rgba(232,213,207,0.24)",
                  boxShadow: "0 30px 70px rgba(0,0,0,0.34)",
                  background: "var(--blush)",
                }}
              >
                <img
                  src="/images/scenes/marvis-garden.webp"
                  alt="MARVIS Garden Collection — Dreamy Osmanthus, Sinuous Lily, Kissing Rose"
                  style={{ width: "100%", aspectRatio: "5 / 4", objectFit: "cover" }}
                />
              </div>
            </div>

            <div style={{ minWidth: 0 }}>
              <div className="ls-eyebrow" style={{ color: "var(--blush)" }}>
                01 · ФЛОРЕНЦ, ИТАЛИ · 1958 ОНООС
              </div>
              <h2
                className="ls-display"
                style={{
                  fontSize: "clamp(42px, 5vw, 66px)",
                  margin: "12px 0 8px",
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                }}
              >
                MARVIS
              </h2>
              <div
                className="ls-display"
                style={{
                  fontSize: 22,
                  fontStyle: "italic",
                  color: "var(--champagne)",
                  marginBottom: 18,
                }}
              >
                The Art of the Smile
              </div>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.78,
                  color: "rgba(244, 239, 231, 0.88)",
                  margin: "0 0 26px",
                }}
              >
                Өнгөлөг, цуглуулгын шинжтэй Итали амны хөндийн арчилгаа. Сонгодог хүчтэй гаанаас
                эхлээд мэлрэг цэцэг, шанцай, цагаан гаа, хар интоор, османтус хүртэлх өвөрмөц
                амтууд өдөр тутмын дадлыг урлаг болгоно.
              </p>

              {/* Editorial horizontal preview list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {marvisFeatured.map((p) => (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "54px minmax(0, 1fr) auto",
                      gap: 14,
                      alignItems: "center",
                      padding: "10px 14px",
                      borderRadius: 10,
                      background: "rgba(244, 239, 231, 0.08)",
                      border: "1px solid rgba(244, 239, 231, 0.16)",
                    }}
                  >
                    <img
                      src={p.thumbnail}
                      alt={p.name}
                      style={{
                        width: 54,
                        height: 54,
                        objectFit: "contain",
                        background: "#ffffff",
                        borderRadius: 8,
                        padding: 4,
                      }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--ivory)" }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: "var(--blush)" }}>{p.subCategoryLabel}</div>
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "var(--champagne)" }}>
                      {formatMnt(p.price)}
                    </span>
                  </Link>
                ))}
              </div>

              <Link href="/brands/marvis" className="ls-btn ls-btn-champagne">
                MARVIS цуглуулга нээх <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE MARVIS FLAVOR DISCOVERY */}
      <MarvisFlavorDiscovery />

      {/* 4. PRORASO — ASYMMETRIC BARBER RITUAL SECTION */}
      <section
        style={{
          background: "var(--forest)",
          color: "var(--ivory)",
          paddingBlock: 88,
        }}
      >
        <div className="ls-container">
          <div className="ls-grid-asymmetric-40-60" style={{ marginBottom: 44 }}>
            <div style={{ minWidth: 0 }}>
              <div className="ls-eyebrow" style={{ color: "var(--champagne)" }}>
                02 · ФЛОРЕНЦ, ИТАЛИ · 1948 ОНООС
              </div>
              <h2
                className="ls-display"
                style={{
                  fontSize: "clamp(42px, 5vw, 64px)",
                  margin: "12px 0 8px",
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                }}
              >
                PRORASO
              </h2>
              <div
                className="ls-display"
                style={{
                  fontSize: 22,
                  fontStyle: "italic",
                  color: "var(--champagne)",
                  marginBottom: 18,
                }}
              >
                The Barber Tradition
              </div>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.78,
                  color: "rgba(244, 239, 231, 0.86)",
                  margin: "0 0 24px",
                }}
              >
                Италийн барбер соёлыг 75 гаруй жил тодорхойлж буй сонгодог сахлын тос, хөөс,
                сахлын бальзам, тос болон мэргэжлийн хэрэгслүүд.
              </p>

              {/* 3-step Barber Ritual Strip */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10, marginBottom: 28 }}>
                {[
                  { step: "01", title: "Бэлтгэл", desc: "Сахал зөөлрүүлэх тос" },
                  { step: "02", title: "Хусалт", desc: "Хөөс, саван, сойз" },
                  { step: "03", title: "Арчилгаа", desc: "Бальзам ба сахал тос" },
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

              <Link href="/brands/proraso" className="ls-btn ls-btn-champagne">
                PRORASO бүх бүтээгдэхүүн <ArrowRight size={15} />
              </Link>
            </div>

            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                border: "1px solid rgba(199,168,120,0.28)",
                boxShadow: "0 28px 60px rgba(0,0,0,0.3)",
              }}
            >
              <img
                src="/images/scenes/proraso-barber.webp"
                alt="PRORASO Italian Barber Shaving Cream and Brush"
                style={{ width: "100%", aspectRatio: "16 / 11", objectFit: "cover" }}
              />
            </div>
          </div>

          <div className="ls-grid-4">
            {prorasoFeatured.map((p) => (
              <ProductCard key={p.id} product={p} darkSurface />
            ))}
          </div>
        </div>
      </section>

      {/* 5. TENAX — BOLD DARK MODERN GENTLEMAN */}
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
              <div
                className="ls-display"
                style={{ fontSize: 22, fontStyle: "italic", color: "var(--champagne)", marginBottom: 16 }}
              >
                The Modern Gentleman
              </div>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.75,
                  color: "rgba(244, 239, 231, 0.8)",
                  maxWidth: 520,
                  margin: "0 0 26px",
                }}
              >
                Proraso-г бүтээгч Италийн Ludovico Martelli үйлдвэрийн эрэгтэй үс засалтын шугам —
                хүчтэй барилттай помад, гялалзсан болон матт хэв маяг, өдөр тутмын шампунь.
              </p>

              <div className="ls-grid-2" style={{ gap: 16, marginBottom: 26 }}>
                {tenaxFeatured.map((p) => (
                  <ProductCard key={p.id} product={p} darkSurface />
                ))}
              </div>

              <Link href="/brands/tenax" className="ls-btn ls-btn-outline-light">
                TENAX цуглуулга үзэх <ArrowRight size={15} />
              </Link>
            </div>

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
                alt="Italian Grooming Atelier — Modern Gentleman Essentials"
                style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. VALOBRA — REFINED ARTISAN SOAP & GIFTING */}
      <section
        style={{
          background: "linear-gradient(180deg, var(--beige) 0%, var(--ivory) 100%)",
          color: "var(--espresso)",
          paddingBlock: 88,
        }}
      >
        <div className="ls-container">
          <div className="ls-grid-asymmetric-40-60" style={{ marginBottom: 42 }}>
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
              <div
                className="ls-display"
                style={{ fontSize: 22, fontStyle: "italic", color: "var(--forest)", marginBottom: 16 }}
              >
                The Art of Soap
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.78, color: "var(--ink-muted)", margin: "0 0 24px" }}>
                1903 оноос хойш Италийн Генуя хотод гар аргаар урласан ургамлын гаралтай тансаг
                саван ба сонгодог бэлгийн цуглуулгууд — Lattuga, Reseda, Pratolina, Primula,
                Assoluta.
              </p>
              <Link href="/brands/valobra" className="ls-btn ls-btn-forest">
                VALOBRA саван & бэлгийн багц <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="ls-grid-4">
            {valobraFeatured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. GROOMING ROUTINE FINDER */}
      <RoutineFinder />

      {/* 8. CLEAN PRODUCT DISCOVERY AREA */}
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
                ОНЦЛОХ СОНГОЛТ · {CATALOG.stats.inStockProducts} БЭЛЭН БҮТЭЭГДЭХҮҮН
              </div>
              <h2 className="ls-display" style={{ fontSize: "clamp(32px, 4vw, 48px)", margin: "8px 0 0", fontWeight: 500 }}>
                Эрэлттэй болон хямдралтай бүтээгдэхүүн
              </h2>
            </div>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүх бүтээгдэхүүн ({CATALOG.stats.totalProducts}) <ArrowRight size={15} />
            </Link>
          </div>

          <div className="ls-grid-4">
            {curatedDiscovery.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. EDITORIAL & SOCIAL MEDIA — THE ART OF GROOMING */}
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
              <Link
                href={`/articles/${leadArticle.id}`}
                className="ls-card"
                style={{ display: "flex", flexDirection: "column" }}
              >
                <div style={{ aspectRatio: "16 / 10", overflow: "hidden", background: "var(--beige)" }}>
                  <img
                    src={leadArticle.image}
                    alt={leadArticle.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: 26, flex: 1, display: "flex", flexDirection: "column" }}>
                  <div className="ls-eyebrow" style={{ color: "var(--burgundy)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <ShieldCheck size={13} /> Албан ёсны мэдээлэл · Luscinia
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
                      style={{
                        width: 110,
                        height: 88,
                        objectFit: "cover",
                        borderRadius: 8,
                      }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--burgundy)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        Luscinia Journal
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
                Шинэ амт, урамшуулал, бэлгийн цуглуулгуудыг Luscinia-ийн албан ёсны хуудсуудаас дагаарай.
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
