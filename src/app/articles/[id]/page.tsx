import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getArticleById, getArticles } from "@/lib/catalog";

export function generateStaticParams() {
  return getArticles(true).map((a) => ({ id: String(a.id) }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getArticleById(Number(id));
  if (!article) notFound();

  return (
    <section className="ls-section" style={{ paddingTop: 40 }}>
      <div className="ls-container" style={{ maxWidth: 860 }}>
        <Link
          href="/articles"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            fontWeight: 700,
            color: "var(--burgundy)",
            marginBottom: 20,
          }}
        >
          <ArrowLeft size={14} /> Бүх нийтлэл рүү буцах
        </Link>

        <div className="ls-eyebrow" style={{ color: "var(--ink-muted)" }}>
          LUSCINIA JOURNAL · {new Date(article.publishedAt).toISOString().slice(0, 10)}
        </div>
        <h1 className="ls-display" style={{ fontSize: "clamp(34px, 4.4vw, 52px)", margin: "10px 0 24px", fontWeight: 500 }}>
          {article.title}
        </h1>

        <div
          style={{
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid var(--border-warm)",
            marginBottom: 28,
            background: "var(--beige)",
          }}
        >
          <img src={article.image} alt={article.title} style={{ width: "100%", maxHeight: 520, objectFit: "cover" }} />
        </div>

        <article
          className="ls-card"
          style={{
            padding: "30px 32px",
            fontSize: 15.5,
            lineHeight: 1.85,
            color: "var(--espresso)",
            whiteSpace: "pre-line",
          }}
        >
          {article.body || article.summary}
        </article>

        <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer" className="ls-btn ls-btn-outline-dark">
            Эх нийтлэл (luscinia.mn) <ExternalLink size={14} />
          </a>
          <a href={article.socialUrl} target="_blank" rel="noopener noreferrer" className="ls-btn ls-btn-primary">
            Facebook · Marvis.Mongolia <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
