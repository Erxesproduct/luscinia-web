import React, { Suspense } from "react";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { CATALOG } from "@/lib/catalog";

export const metadata = {
  title: "Бүх бүтээгдэхүүн — Luscinia | MARVIS, PRORASO, TENAX, VALOBRA",
  description: "Luscinia дэлгүүрийн Италийн бүх бүтээгдэхүүн, амт, ангилал ба үнийн жагсаалт.",
};

export default function ProductsPage() {
  return (
    <section className="ls-section" style={{ paddingTop: 44 }}>
      <div className="ls-container">
        <div style={{ marginBottom: 30, maxWidth: 680 }}>
          <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
            LUSCINIA CATALOG · {CATALOG.stats.inStockProducts} БЭЛЭН / {CATALOG.stats.totalProducts} НИЙТ
          </div>
          <h1 className="ls-display" style={{ fontSize: "clamp(36px, 4.4vw, 54px)", margin: "8px 0 10px", fontWeight: 500 }}>
            Бүх бүтээгдэхүүн
          </h1>
          <p style={{ margin: 0, fontSize: 15, color: "var(--ink-muted)" }}>
            MARVIS, PRORASO, TENAX, VALOBRA брэндийн албан ёсны Итали бүтээгдэхүүнүүд. Анхны харагдацаар зөвхөн захиалах боломжтой бэлэн бараанууд шүүгдэнэ.
          </p>
        </div>

        <Suspense fallback={<div style={{ padding: 40, textAlign: "center" }}>Каталог ачаалж байна...</div>}>
          <CatalogBrowser />
        </Suspense>
      </div>
    </section>
  );
}
