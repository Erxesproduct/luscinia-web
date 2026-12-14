"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { getProductsByRoutine } from "@/lib/catalog";
import type { RoutineSlug } from "@/lib/types";
import { ProductCard } from "./ProductCard";

const ROUTINES: Array<{
  slug: RoutineSlug;
  title: string;
  subtitle: string;
  note: string;
}> = [
  {
    slug: "daily-oral",
    title: "Өдөр тутмын амны хөндийн арчилгаа",
    subtitle: "Marvis шүдний оо ба сойз",
    note: "Өглөө, оройн арчилгааг Италийн өвөрмөц амт, загвартай хослуулсан сонголтууд.",
  },
  {
    slug: "fresh-breath",
    title: "Цэнгэг амьсгал",
    subtitle: "Гаатай оо ба ам зайлагч",
    note: "Урт хугацаанд сэргэг мэдрэмж төрүүлэх гаа болон анхилуун ургамлын цуглуулга.",
  },
  {
    slug: "traditional-shaving",
    title: "Уламжлалт сахал хусалт",
    subtitle: "Proraso хөөс, тос, хэрэгсэл",
    note: "Италийн сонгодог барбер уламжлалаар арьсыг зөөлрүүлж, тухтай хусах арчилгаа.",
  },
  {
    slug: "beard-care",
    title: "Сахал арчилгаа",
    subtitle: "Proraso шампунь, бальзам, багц",
    note: "Сахлыг цэвэрлэх, зөөлрүүлэх, хэлбэр барих өдөр тутмын цогц шийдлүүд.",
  },
  {
    slug: "hair-styling",
    title: "Үс засалт",
    subtitle: "Tenax шампунь, помад, гел",
    note: "Орчин үеийн эрчүүдэд зориулсан цэвэр, цэгцтэй үс арчилгаа болон засалт.",
  },
  {
    slug: "gift-selection",
    title: "Бэлгийн сонголт",
    subtitle: "Valobra саван & Proraso багц",
    note: "Италийн тансаг савлагаатай, утга учиртай бэлгийн цуглуулгууд.",
  },
];

export function RoutineFinder() {
  const [activeRoutine, setActiveRoutine] = useState<RoutineSlug>("daily-oral");

  const activeMeta = ROUTINES.find((r) => r.slug === activeRoutine) || ROUTINES[0];
  const products = useMemo(() => getProductsByRoutine(activeRoutine).slice(0, 4), [activeRoutine]);

  return (
    <section className="ls-section" style={{ background: "var(--ivory-soft)", borderTop: "1px solid var(--border-warm)" }}>
      <div className="ls-container">
        <div style={{ maxWidth: 640, marginBottom: 30 }}>
          <div className="ls-eyebrow" style={{ color: "var(--burgundy)", display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Sparkles size={13} />
            <span>GROOMING ROUTINE FINDER</span>
          </div>
          <h2 className="ls-display" style={{ fontSize: "clamp(34px, 4.2vw, 52px)", margin: "10px 0 10px", fontWeight: 500 }}>
            Өөрийн арчилгааны хэв маягийг сонгоно уу
          </h2>
          <p style={{ fontSize: 15, color: "var(--ink-muted)", margin: 0 }}>
            Таны өдөр тутмын хэрэгцээнд нийцэх одоогоор бэлэн байгаа бүтээгдэхүүнүүдийг шууд санал болгоё.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 12,
            marginBottom: 30,
          }}
        >
          {ROUTINES.map((r) => {
            const active = r.slug === activeRoutine;
            return (
              <button
                key={r.slug}
                type="button"
                onClick={() => setActiveRoutine(r.slug)}
                style={{
                  textAlign: "left",
                  padding: "16px 18px",
                  borderRadius: 12,
                  border: active ? "1.5px solid var(--burgundy)" : "1px solid var(--border-warm)",
                  background: active ? "var(--burgundy)" : "#ffffff",
                  color: active ? "var(--ivory)" : "var(--espresso)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <div style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 4 }}>{r.title}</div>
                <div style={{ fontSize: 12.5, opacity: active ? 0.85 : 0.65 }}>{r.subtitle}</div>
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 22,
          }}
        >
          <p style={{ margin: 0, fontSize: 14.5, color: "var(--ink-muted)" }}>{activeMeta.note}</p>
          <Link href="/products" style={{ fontSize: 13, fontWeight: 700, color: "var(--burgundy)", display: "inline-flex", alignItems: "center", gap: 6 }}>
            Бүх каталогийг харах <ArrowRight size={14} />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="ls-grid-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="ls-card" style={{ padding: 32, textAlign: "center", color: "var(--ink-muted)" }}>
            Энэ ангилалд одоогоор бэлэн бүтээгдэхүүн шинэчлэгдэж байна.{" "}
            <Link href="/products" style={{ color: "var(--burgundy)", fontWeight: 700 }}>
              Бүх бүтээгдэхүүн үзэх
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
