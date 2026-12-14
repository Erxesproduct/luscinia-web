import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CATALOG } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="ls-footer">
      <div className="ls-container">
        <div className="ls-footer-grid">
          <div>
            <div
              className="ls-display"
              style={{
                fontSize: 32,
                letterSpacing: "0.22em",
                fontWeight: 600,
                color: "var(--ivory)",
              }}
            >
              LUSCINIA
            </div>
            <div
              className="ls-eyebrow"
              style={{ color: "var(--champagne)", marginTop: 4, marginBottom: 16 }}
            >
              The Italian Grooming Atelier
            </div>
            <p
              style={{
                fontSize: 13.5,
                lineHeight: 1.7,
                color: "rgba(244, 239, 231, 0.78)",
                margin: "0 0 20px",
                maxWidth: 340,
              }}
            >
              MARVIS, PRORASO, TENAX, VALOBRA зэрэг Италийн уламжлалт тансаг зэрэглэлийн
              арчилгааны брэндүүдийн Монгол дахь албан ёсны дистрибьютер.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a
                href={CATALOG.shop.facebook}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "8px 14px",
                  borderRadius: 999,
                  border: "1px solid rgba(244, 239, 231, 0.25)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--ivory)",
                }}
              >
                Facebook · Marvis.Mongolia
              </a>
              <a
                href={CATALOG.shop.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: "8px 14px",
                  borderRadius: 999,
                  border: "1px solid rgba(244, 239, 231, 0.25)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--ivory)",
                }}
              >
                Instagram · @marvis_mongolia
              </a>
            </div>
          </div>

          <div>
            <div className="ls-eyebrow" style={{ color: "var(--champagne)", marginBottom: 14 }}>
              Италийн брэндүүд
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 14 }}>
              <li><Link href="/brands/marvis">MARVIS — Амны хөндийн арчилгаа</Link></li>
              <li><Link href="/brands/proraso">PRORASO — Барбер уламжлал</Link></li>
              <li><Link href="/brands/tenax">TENAX — Эрэгтэй үс засалт</Link></li>
              <li><Link href="/brands/valobra">VALOBRA — Гар хийцийн саван</Link></li>
            </ul>
          </div>

          <div>
            <div className="ls-eyebrow" style={{ color: "var(--champagne)", marginBottom: 14 }}>
              Ангилал & Тусламж
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10, fontSize: 14 }}>
              <li><Link href="/products">Бүх бүтээгдэхүүн</Link></li>
              <li><Link href="/articles">Нийтлэл · The Art of Grooming</Link></li>
              <li><Link href="/delivery">Хүргэлт ба буцаалтын нөхцөл</Link></li>
              <li><Link href="/orders">Захиалга шалгах & eBarimt</Link></li>
              <li><Link href="/about">Бидний тухай · Албан ёсны эрх</Link></li>
            </ul>
          </div>

          <div>
            <div className="ls-eyebrow" style={{ color: "var(--champagne)", marginBottom: 14 }}>
              Холбоо барих
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 13.5, color: "rgba(244, 239, 231, 0.85)" }}>
              <a href="tel:89003184" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Phone size={15} style={{ color: "var(--champagne)", flexShrink: 0 }} />
                <span>{CATALOG.shop.phone}</span>
              </a>
              <a href={`mailto:${CATALOG.shop.email}`} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Mail size={15} style={{ color: "var(--champagne)", flexShrink: 0 }} />
                <span>{CATALOG.shop.email}</span>
              </a>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <MapPin size={15} style={{ color: "var(--champagne)", flexShrink: 0, marginTop: 3 }} />
                <span>СБД 1-р хороо, The One Residence хотхон, 26Д байр, 1 тоот.</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            paddingTop: 22,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 12.5,
            color: "rgba(244, 239, 231, 0.6)",
          }}
        >
          <span>© {new Date().getFullYear()} Luscinia LLC · Италийн арчилгааны албан ёсны дистрибьютер</span>
          <span>Улаанбаатар хот · Албан ёсны баталгаатай худалдаа</span>
        </div>
      </div>
    </footer>
  );
}
