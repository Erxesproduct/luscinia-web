import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { CATALOG } from "@/lib/catalog";

export const metadata = {
  title: "Бидний тухай — Luscinia | Италийн албан ёсны дистрибьютер",
  description: "MARVIS, PRORASO, TENAX, VALOBRA брэндүүдийн Монгол дахь албан ёсны дистрибьютер Luscinia LLC.",
};

export default function AboutPage() {
  return (
    <section className="ls-section" style={{ paddingTop: 48 }}>
      <div className="ls-container">
        <div className="ls-grid-asymmetric-60-40" style={{ marginBottom: 56 }}>
          <div>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
              LUSCINIA LLC · МОНГОЛ ДАХЬ АЛБАН ЁСНЫ ДИСТРИБЬЮТЕР
            </div>
            <h1 className="ls-display" style={{ fontSize: "clamp(38px, 4.8vw, 60px)", margin: "10px 0 18px", fontWeight: 500 }}>
              Италийн арчилгааны өв соёлыг Улаанбаатарт.
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--ink-muted)", marginBottom: 22 }}>
              {CATALOG.shop.about}
            </p>
            <div
              style={{
                padding: 18,
                borderRadius: 12,
                background: "var(--ivory-soft)",
                border: "1px solid var(--border-warm)",
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                marginBottom: 26,
              }}
            >
              <ShieldCheck size={22} style={{ color: "var(--burgundy)", flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 14, lineHeight: 1.65 }}>
                <strong>Жинхэнэ гарал үүслийн баталгаа:</strong> Манай дэлгүүрээр худалдаалагдаж буй
                бүх MARVIS, PRORASO, TENAX, VALOBRA бүтээгдэхүүн Италийн үйлдвэрлэгчээс шууд
                нийлүүлэгддэг.
              </div>
            </div>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүтээгдэхүүн үзэх <ArrowRight size={15} />
            </Link>
          </div>

          <div
            style={{
              borderRadius: 18,
              overflow: "hidden",
              border: "1px solid var(--border-warm)",
              boxShadow: "var(--shadow-editorial)",
            }}
          >
            <img
              src="/images/scenes/atelier-flatlay.webp"
              alt="Luscinia Italian Grooming Atelier"
              style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover" }}
            />
          </div>
        </div>

        {/* Contact & Showroom */}
        <div className="ls-card" style={{ padding: 32 }}>
          <div className="ls-grid-2">
            <div>
              <div className="ls-eyebrow" style={{ color: "var(--burgundy)", marginBottom: 8 }}>
                ШОУРҮҮМ & ХОЛБОО БАРИХ
              </div>
              <h2 className="ls-display" style={{ fontSize: 34, margin: "0 0 18px", fontWeight: 500 }}>
                Luscinia дэлгүүр
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 15 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Phone size={17} style={{ color: "var(--burgundy)" }} />
                  <a href="tel:89003184"><strong>{CATALOG.shop.phone}</strong></a>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Mail size={17} style={{ color: "var(--burgundy)" }} />
                  <a href={`mailto:${CATALOG.shop.email}`}>{CATALOG.shop.email}</a>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <MapPin size={17} style={{ color: "var(--burgundy)", marginTop: 3, flexShrink: 0 }} />
                  <span>СБД 1-р хороо, The One Residence хотхон, 26Д байр, 1 тоот.</span>
                </div>
              </div>
            </div>

            <div>
              <div className="ls-eyebrow" style={{ color: "var(--burgundy)", marginBottom: 8 }}>
                АЛБАН ЁСНЫ СУВГУУД
              </div>
              <p style={{ fontSize: 14.5, color: "var(--ink-muted)", marginBottom: 20 }}>
                Шинэ цуглуулга, бэлгийн багц, салбар цэгүүдийн мэдээллийг манай албан ёсны сошиал хуудсуудаас аваарай.
              </p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a href={CATALOG.shop.facebook} target="_blank" rel="noopener noreferrer" className="ls-btn ls-btn-primary">
                  Facebook · Marvis.Mongolia <ExternalLink size={14} />
                </a>
                <a href={CATALOG.shop.instagram} target="_blank" rel="noopener noreferrer" className="ls-btn ls-btn-outline-dark">
                  Instagram · @marvis_mongolia <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
