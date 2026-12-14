import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CATALOG, getArticles } from "@/lib/catalog";

export const metadata = {
  title: "Нийтлэл — THE ART OF GROOMING | Luscinia",
  description: "Италийн арчилгааны соёл, Marvis амтны цуглуулга, Proraso сахал хусалтын зөвлөгөө ба Luscinia-ийн албан ёсны мэдээлэл.",
};

export default function ArticlesPage() {
  const articles = getArticles();

  return (
    <section className="ls-section" style={{ paddingTop: 48 }}>
      <div className="ls-container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: 18,
            marginBottom: 38,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
              LUSCINIA EDITORIAL JOURNAL
            </div>
            <h1 className="ls-display" style={{ fontSize: "clamp(38px, 4.6vw, 58px)", margin: "8px 0 10px", fontWeight: 500 }}>
              THE ART OF GROOMING.
            </h1>
            <p style={{ margin: 0, fontSize: 15, color: "var(--ink-muted)" }}>
              Luscinia.mn дээр нийтлэгдсэн бодит нийтлэл, брэнд мэдээлэл болон албан ёсны дистрибьютерийн зөвлөмжүүд.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={CATALOG.shop.facebook} target="_blank" rel="noopener noreferrer" className="ls-btn ls-btn-outline-dark" style={{ minHeight: 40, padding: "8px 16px" }}>
              Facebook <ExternalLink size={13} />
            </a>
            <a href={CATALOG.shop.instagram} target="_blank" rel="noopener noreferrer" className="ls-btn ls-btn-primary" style={{ minHeight: 40, padding: "8px 16px" }}>
              Instagram <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div className="ls-grid-3">
          {articles.map((art) => (
            <Link
              key={art.id}
              href={`/articles/${art.id}`}
              className="ls-card"
              style={{ display: "flex", flexDirection: "column" }}
            >
              <div style={{ aspectRatio: "16 / 10", overflow: "hidden", background: "var(--beige)" }}>
                <img
                  src={art.image}
                  alt={art.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
                  {new Date(art.publishedAt).toISOString().slice(0, 10)}
                </div>
                <h2 className="ls-display" style={{ fontSize: 24, margin: "8px 0 8px", fontWeight: 600 }}>
                  {art.title}
                </h2>
                <p style={{ fontSize: 13.5, color: "var(--ink-muted)", margin: "0 0 16px", lineHeight: 1.65 }}>
                  {art.summary}
                </p>
                <span style={{ marginTop: "auto", fontSize: 13, fontWeight: 700, color: "var(--burgundy)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  Дэлгэрэнгүй унших <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
