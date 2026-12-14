"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";

const FREE_DELIVERY_THRESHOLD = 150000;

export function CartDrawer() {
  const { cart, cartSubtotal, isCartOpen, closeCart, updateCartQty, removeFromCart } = useStore();

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 80,
        background: "rgba(33, 26, 23, 0.54)",
        display: "flex",
        justifyContent: "flex-end",
      }}
      onClick={closeCart}
    >
      <aside
        aria-label="Худалдан авалтын сагс"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(440px, 100vw)",
          height: "100%",
          background: "var(--ivory-soft)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-18px 0 48px rgba(0, 0, 0, 0.22)",
        }}
      >
        <div
          style={{
            padding: "20px 22px",
            borderBottom: "1px solid var(--border-warm)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>Luscinia Сагс</div>
            <h2 className="ls-display" style={{ margin: "2px 0 0", fontSize: 26, fontWeight: 600 }}>
              Таны сонголт ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button type="button" className="ls-icon-btn" onClick={closeCart} aria-label="Сагс хаах">
            <X size={18} />
          </button>
        </div>

        {/* Free delivery progress */}
        <div
          style={{
            padding: "12px 22px",
            background: "var(--ivory)",
            borderBottom: "1px solid var(--border-warm)",
            fontSize: 12.5,
            color: "var(--espresso)",
          }}
        >
          {remainingForFree === 0 && cartSubtotal > 0 ? (
            <span style={{ color: "var(--forest)", fontWeight: 700 }}>
              Улаанбаатар хот доторх ҮНЭГҮЙ хүргэлтийн нөхцөл хангагдлаа!
            </span>
          ) : (
            <span>
              Улаанбаатар хот дотор үнэгүй хүргүүлэхэд{" "}
              <strong>{formatMnt(remainingForFree)}</strong> дутуу байна.
            </span>
          )}
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "18px 22px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingBlock: 56 }}>
              <ShoppingBag size={36} style={{ color: "var(--champagne)", margin: "0 auto 12px" }} />
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Таны сагс хоосон байна</div>
              <p style={{ fontSize: 13.5, color: "var(--ink-muted)", marginBottom: 20 }}>
                Италийн Marvis, Proraso, Tenax, Valobra бүтээгдэхүүнүүдээс сонгоорой.
              </p>
              <Link href="/products" className="ls-btn ls-btn-primary" onClick={closeCart}>
                Бүтээгдэхүүн үзэх
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {cart.map((item) => (
                <div
                  key={item.productId}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "74px minmax(0, 1fr)",
                    gap: 14,
                    paddingBottom: 16,
                    borderBottom: "1px solid var(--border-warm)",
                  }}
                >
                  <Link
                    href={`/products/${item.productId}`}
                    onClick={closeCart}
                    style={{
                      width: 74,
                      height: 74,
                      borderRadius: 8,
                      background: "#ffffff",
                      border: "1px solid var(--border-warm)",
                      padding: 6,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Link>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--burgundy)", letterSpacing: "0.08em" }}>
                      {item.brandName}
                    </div>
                    <Link
                      href={`/products/${item.productId}`}
                      onClick={closeCart}
                      style={{ fontSize: 13.5, fontWeight: 600, display: "block", marginBottom: 4 }}
                    >
                      {item.name}
                    </Link>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                      {formatMnt(item.price * item.quantity)}
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          border: "1px solid var(--border-warm)",
                          borderRadius: 999,
                          background: "#ffffff",
                        }}
                      >
                        <button
                          type="button"
                          aria-label="Тоо багасгах"
                          onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                          style={{ width: 30, height: 30, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ minWidth: 24, textAlign: "center", fontSize: 13, fontWeight: 700 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Тоо нэмэх"
                          onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                          style={{ width: 30, height: 30, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label="Сагснаас устгах"
                        onClick={() => removeFromCart(item.productId)}
                        style={{ border: "none", background: "transparent", color: "var(--ink-muted)", cursor: "pointer", padding: 6 }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ padding: "18px 22px", borderTop: "1px solid var(--border-warm)", background: "#ffffff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, fontSize: 15 }}>
              <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
              <strong style={{ fontSize: 18 }}>{formatMnt(cartSubtotal)}</strong>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Link href="/checkout" className="ls-btn ls-btn-primary" style={{ width: "100%" }} onClick={closeCart}>
                Захиалга хийх <ArrowRight size={15} />
              </Link>
              <Link href="/cart" className="ls-btn ls-btn-outline-dark" style={{ width: "100%" }} onClick={closeCart}>
                Сагс дэлгэрэнгүй үзэх
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
