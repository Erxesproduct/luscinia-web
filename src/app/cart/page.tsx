"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

const FREE_DELIVERY_THRESHOLD = 150000;

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQty, removeFromCart, clearCart } = useStore();
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  return (
    <section className="ls-section" style={{ paddingTop: 44 }}>
      <div className="ls-container">
        <div style={{ marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>LUSCINIA САГС</div>
            <h1 className="ls-display" style={{ fontSize: 44, margin: "8px 0 0", fontWeight: 500 }}>
              Таны сагс
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              style={{
                border: "none",
                background: "transparent",
                color: "var(--ink-muted)",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Сагс хоослох
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="ls-card" style={{ padding: "64px 24px", textAlign: "center" }}>
            <ShoppingBag size={40} style={{ color: "var(--champagne)", margin: "0 auto 14px" }} />
            <h2 className="ls-display" style={{ fontSize: 30, margin: "0 0 8px" }}>
              Таны сагс одоогоор хоосон байна
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 14.5, marginBottom: 24 }}>
              Италийн MARVIS, PRORASO, TENAX, VALOBRA бүтээгдэхүүнүүдээс сонгон сагсандаа нэмээрэй.
            </p>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүх бүтээгдэхүүн үзэх <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="ls-grid-asymmetric-60-40" style={{ alignItems: "start" }}>
            <div className="ls-card" style={{ padding: 24 }}>
              {cart.map((item) => (
                <div
                  key={item.productId}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "88px minmax(0, 1fr)",
                    gap: 18,
                    paddingBlock: 16,
                    borderBottom: "1px solid var(--border-warm)",
                    alignItems: "center",
                  }}
                >
                  <Link
                    href={`/products/${item.productId}`}
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 10,
                      background: "#ffffff",
                      border: "1px solid var(--border-warm)",
                      padding: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </Link>

                  <div style={{ minWidth: 0 }}>
                    <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>{item.brandName}</div>
                    <Link href={`/products/${item.productId}`} style={{ fontSize: 16, fontWeight: 600, display: "block", marginBlock: "4px 6px" }}>
                      {item.name}
                    </Link>
                    <div style={{ fontSize: 14, color: "var(--ink-muted)", marginBottom: 10 }}>
                      Нэгж үнэ: {formatMnt(item.price)}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                      <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid var(--border-warm)", borderRadius: 999, background: "#ffffff" }}>
                        <button
                          type="button"
                          aria-label="Тоо багасгах"
                          onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                          style={{ width: 34, height: 34, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ minWidth: 28, textAlign: "center", fontWeight: 700 }}>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Тоо нэмэх"
                          onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                          style={{ width: 34, height: 34, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <strong style={{ fontSize: 17 }}>{formatMnt(item.price * item.quantity)}</strong>
                        <button
                          type="button"
                          aria-label="Устгах"
                          onClick={() => removeFromCart(item.productId)}
                          style={{ border: "none", background: "transparent", color: "var(--ink-muted)", cursor: "pointer" }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="ls-card" style={{ padding: 26 }}>
              <div className="ls-eyebrow" style={{ color: "var(--burgundy)", marginBottom: 8 }}>
                ЗАХИАЛГЫН ХУРААНГУЙ
              </div>
              <h2 className="ls-display" style={{ fontSize: 28, margin: "0 0 18px", fontWeight: 500 }}>
                Төлбөрийн мэдээлэл
              </h2>

              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14.5 }}>
                <span style={{ color: "var(--ink-muted)" }}>Барааны нийлбэр</span>
                <strong>{formatMnt(cartSubtotal)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 14.5 }}>
                <span style={{ color: "var(--ink-muted)" }}>Хүргэлтийн төлбөр</span>
                <span>{remainingForFree === 0 ? "0₮ (УБ үнэгүй)" : "Захиалга дээр бүсээр бодогдоно"}</span>
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 10,
                  background: "var(--ivory)",
                  fontSize: 13,
                  color: remainingForFree === 0 ? "var(--forest)" : "var(--ink-muted)",
                  marginBottom: 20,
                }}
              >
                {remainingForFree === 0
                  ? "Улаанбаатар хот доторх үндсэн бүсэд ҮНЭГҮЙ хүргэлт идэвхжлээ."
                  : `Улаанбаатар хот дотор үнэгүй хүргүүлэхэд ${formatMnt(remainingForFree)} дутуу байна.`}
              </div>

              <Link href="/checkout" className="ls-btn ls-btn-primary" style={{ width: "100%" }}>
                Төлбөр ба захиалга руу шилжих <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
