import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { CATALOG, getBrandBySlug } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { MarvisFlavorDiscovery } from "@/components/MarvisFlavorDiscovery";

export function generateStaticParams() {
  return CATALOG.brands.map((b) => ({ slug: b.slug }));
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const isLight = brand.slug === "valobra";

  return (
    <>
      <section
        style={{
          background: brand.palette.bg,
          color: brand.palette.ink,
          paddingBlock: 64,
          borderBottom: "1px solid var(--border-warm)",
        }}
      >
        <div className="ls-container">
          <div className="ls-grid-asymmetric-60-40">
            <div>
              <div className="ls-eyebrow" style={{ color: brand.palette.accent }}>
                {brand.origin} · {brand.inStockCount} БЭЛЭН БҮТЭЭГДЭХҮҮН
              </div>
              <h1
                className="ls-display"
                style={{
                  fontSize: "clamp(44px, 5.2vw, 70px)",
                  margin: "10px 0 8px",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                }}
              >
                {brand.name}
              </h1>
              <div
                className="ls-display"
                style={{
                  fontSize: 24,
                  fontStyle: "italic",
                  color: brand.palette.accent,
                  marginBottom: 16,
                }}
              >
                {brand.tagline}
              </div>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.75,
                  opacity: isLight ? 0.85 : 0.88,
                  maxWidth: 540,
                  margin: 0,
                }}
              >
                {brand.mnTagline}
              </p>
            </div>

            <div
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: isLight ? "1px solid var(--border-warm)" : "1px solid rgba(244,239,231,0.2)",
                background: isLight ? "#ffffff" : "rgba(0,0,0,0.2)",
              }}
            >
              <img
                src={brand.heroImage}
                alt={`${brand.name} — ${brand.tagline}`}
                style={{ width: "100%", aspectRatio: "16 / 10", objectFit: isLight ? "contain" : "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {brand.slug === "marvis" && <MarvisFlavorDiscovery />}

      <section className="ls-section" style={{ paddingTop: 48 }}>
        <div className="ls-container">
          <Suspense fallback={<div style={{ padding: 40, textAlign: "center" }}>Ачаалж байна...</div>}>
            <CatalogBrowser lockedBrand={brand.slug} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
