"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, Package } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { LUSCINIA_CONFIG, getOrderStatusDef } from "@/lib/store-config";
import { QPayPanel } from "@/components/QPayPanel";
import { ReceiptView } from "@/components/ReceiptView";
import { formatMnt } from "@/lib/catalog";

function OrdersContent() {
  const searchParams = useSearchParams();
  const highlightOrder = searchParams.get("order");
  const { orders } = useStore();

  const progressSteps = LUSCINIA_CONFIG.orderStatuses.filter((s) => s.step > 0);

  return (
    <section className="ls-section" style={{ paddingTop: 44 }}>
      <div className="ls-container">
        <div style={{ marginBottom: 28 }}>
          <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
            ЗАХИАЛГЫН ТҮҮХ & БАРИМТ
          </div>
          <h1 className="ls-display" style={{ fontSize: 44, margin: "8px 0 0", fontWeight: 500 }}>
            Миний захиалгууд
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="ls-card" style={{ padding: "60px 24px", textAlign: "center" }}>
            <Package size={40} style={{ color: "var(--champagne)", margin: "0 auto 12px" }} />
            <h2 className="ls-display" style={{ fontSize: 30, margin: "0 0 8px" }}>
              Бүртгэгдсэн захиалга одоогоор алга байна
            </h2>
            <p style={{ color: "var(--ink-muted)", fontSize: 14.5, marginBottom: 22 }}>
              Бүтээгдэхүүн сонгон захиалга хийсний дараа төлөв, QPay болон eBarimt баримтаа эндээс хянаарай.
            </p>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүтээгдэхүүн үзэх <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            {orders.map((order) => {
              const statusDef = getOrderStatusDef(order.status);
              const isHighlighted = highlightOrder === order.orderNumber;

              return (
                <article
                  key={order.orderNumber}
                  className="ls-card"
                  style={{
                    padding: 26,
                    border: isHighlighted ? "2px solid var(--burgundy)" : undefined,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 12,
                      paddingBottom: 16,
                      borderBottom: "1px solid var(--border-warm)",
                      marginBottom: 20,
                    }}
                  >
                    <div>
                      <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
                        ЗАХИАЛГА #{order.orderNumber}
                      </div>
                      <div style={{ fontSize: 13.5, color: "var(--ink-muted)", marginTop: 4 }}>
                        Огноо: {new Date(order.createdAt).toLocaleString("mn-MN")} · Хүлээн авагч:{" "}
                        <strong>{order.customer.name}</strong> ({order.customer.phone})
                      </div>
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "6px 14px",
                        borderRadius: 999,
                        background: "var(--burgundy)",
                        color: "var(--ivory)",
                        fontSize: 12.5,
                        fontWeight: 700,
                      }}
                    >
                      <Clock size={14} />
                      <span>{statusDef.label}</span>
                    </span>
                  </div>

                  {/* 5-step Order Status Tracker */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                      gap: 10,
                      marginBottom: 22,
                    }}
                  >
                    {progressSteps.map((st) => {
                      const reached = statusDef.step >= st.step;
                      return (
                        <div
                          key={st.key}
                          style={{
                            padding: "12px 14px",
                            borderRadius: 10,
                            border: reached ? "1.5px solid var(--forest)" : "1px solid var(--border-warm)",
                            background: reached ? "rgba(36, 59, 50, 0.08)" : "var(--ivory)",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700, color: reached ? "var(--forest)" : "var(--ink-muted)" }}>
                            <CheckCircle2 size={14} />
                            <span>{st.step}. {st.label}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Items & Delivery */}
                  <div className="ls-grid-2" style={{ gap: 22, alignItems: "start" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      <div style={{ padding: 16, borderRadius: 10, background: "#ffffff", border: "1px solid var(--border-warm)" }}>
                        <strong style={{ fontSize: 14, display: "block", marginBottom: 10 }}>Захиалсан бүтээгдэхүүн</strong>
                        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5 }}>
                          {order.items.map((it) => (
                            <div key={it.productId} style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                              <span>{it.name} × {it.quantity}</span>
                              <strong>{formatMnt(it.price * it.quantity)}</strong>
                            </div>
                          ))}
                        </div>
                        <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--border-warm)", fontSize: 13, color: "var(--ink-muted)" }}>
                          <div><strong>Хүргэлтийн бүс:</strong> {order.deliveryZoneName}</div>
                          <div><strong>Хаяг:</strong> {order.customer.district}, {order.customer.address}</div>
                        </div>
                      </div>

                      {order.paymentMethod === "qpay" && (
                        <QPayPanel orderNumber={order.orderNumber} amount={order.total} qpay={order.qpay} />
                      )}
                    </div>

                    <ReceiptView order={order} />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div style={{ padding: 48, textAlign: "center" }}>Захиалгын мэдээлэл ачаалж байна...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
