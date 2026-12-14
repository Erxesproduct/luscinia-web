import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CATALOG, getArchivedArticles, getArticles } from "@/lib/catalog";

export const metadata = {
  title: "Нийтлэл — THE ART OF GROOMING | Luscinia",
  description: "Италийн арчилгааны соёл, Marvis амтны цуглуулга, Proraso сахал хусалтын зөвлөгөө ба Luscinia-ийн албан ёсны мэдээлэл.",
};

export default function ArticlesPage() {
  const articles = getArticles(false);
  const archived = getArchivedArticles();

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
              Италийн арчилгааны уламжлал, бүтээгдэхүүний мэдлэг болон Luscinia-ийн албан ёсны дистрибьютерийн зөвлөмжүүд.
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

        <div className="ls-grid-3" style={{ marginBottom: 56 }}>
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
                  {art.categoryLabel || "Luscinia Journal"} · {new Date(art.publishedAt).toISOString().slice(0, 10)}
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

        {/* Clearly separated archive of past seasonal announcements */}
        {archived.length > 0 && (
          <div style={{ paddingTop: 32, borderTop: "1px solid var(--border-warm)" }}>
            <div className="ls-eyebrow" style={{ color: "var(--ink-muted)", marginBottom: 14 }}>
              Өнгөрсөн улирлын мэдээллийн архив (хугацаа дууссан урамшууллууд)
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {archived.map((art) => (
                <Link
                  key={art.id}
                  href={`/articles/${art.id}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 16px",
                    borderRadius: 10,
                    background: "var(--ivory-soft)",
                    border: "1px solid var(--border-warm)",
                    fontSize: 14,
                    color: "var(--ink-muted)",
                    flexWrap: "wrap",
                  }}
                >
                  <strong style={{ color: "var(--espresso)" }}>{art.title}</strong>
                  <span style={{ fontSize: 12.5 }}>{new Date(art.publishedAt).toISOString().slice(0, 10)} · Архив</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
