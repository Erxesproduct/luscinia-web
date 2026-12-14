"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Building, CreditCard, QrCode, Store, Truck } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt } from "@/lib/catalog";
import { LUSCINIA_CONFIG, calculateDeliveryFee } from "@/lib/store-config";
import { calculateVatBreakdown, validateOrganizationTin } from "@/lib/ebarimt";
import { QPayPanel } from "@/components/QPayPanel";
import { EBarimtSelector } from "@/components/EBarimtSelector";
import type { EBarimtRecipientType, OrderEBarimtInfo, OrderQPayInfo, PaymentMethodKey } from "@/lib/types";

function generateOrderRef(): string {
  const bytes = new Uint32Array(1);
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
    return `LS-${100000 + (bytes[0] % 900000)}`;
  }
  return `LS-${String(Date.now()).slice(-6)}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, placeOrder } = useStore();

  const [deliveryZoneId, setDeliveryZoneId] = useState(LUSCINIA_CONFIG.deliveryZones[0].id);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodKey>("qpay");
  const [recipientType, setRecipientType] = useState<EBarimtRecipientType>("individual");
  const [organizationTin, setOrganizationTin] = useState("");
  const [organizationName, setOrganizationName] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState(LUSCINIA_CONFIG.ubDistricts[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedZone =
    LUSCINIA_CONFIG.deliveryZones.find((z) => z.id === deliveryZoneId) ||
    LUSCINIA_CONFIG.deliveryZones[0];
  const deliveryFee = calculateDeliveryFee(deliveryZoneId, cartSubtotal);
  const total = cartSubtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <section className="ls-section" style={{ paddingTop: 48 }}>
        <div className="ls-container">
          <div className="ls-card" style={{ textAlign: "center", padding: "64px 24px" }}>
            <h1 className="ls-display" style={{ margin: 0, fontSize: 32 }}>
              Захиалах бүтээгдэхүүн алга байна
            </h1>
            <p style={{ color: "var(--ink-muted)", fontSize: 14.5, marginTop: 10, marginBottom: 24 }}>
              Эхлээд сагсандаа бүтээгдэхүүн нэмээд захиалгаа үргэлжлүүлээрэй.
            </p>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүтээгдэхүүн үзэх <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Хүлээн авагчийн нэрээ оруулна уу.");
      return;
    }
    if (!/^\d{8}$/.test(phone.trim().replace(/[\s-]/g, ""))) {
      setError("Холбоо барих 8 оронтой утасны дугаараа зөв оруулна уу.");
      return;
    }
    if (!selectedZone.isPickup && !address.trim()) {
      setError("Хүргүүлэх дэлгэрэнгүй хаягаа оруулна уу.");
      return;
    }
    if (recipientType === "organization" && !validateOrganizationTin(organizationTin)) {
      setError("Байгууллагын eBarimt авахын тулд 7 эсвэл 11 оронтой ТТД/регистр оруулна уу.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const tempRef = generateOrderRef();
      let qpayInfo: OrderQPayInfo | undefined;

      if (paymentMethod === "qpay") {
        const res = await fetch("/api/payments/qpay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderNumber: tempRef,
            amount: total,
            description: `Luscinia захиалга ${tempRef}`,
          }),
        });
        const data = (await res.json()) as { ok?: boolean; qpay?: OrderQPayInfo };
        if (data.ok && data.qpay) {
          qpayInfo = data.qpay;
        }
      }

      let ebarimtInfo: OrderEBarimtInfo;
      const { vatAmount, netAmount } = calculateVatBreakdown(total);
      try {
        const eRes = await fetch("/api/ebarimt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderNumber: tempRef,
            totalAmount: total,
            recipientType,
            organizationTin: recipientType === "organization" ? organizationTin.trim() : undefined,
            organizationName: recipientType === "organization" ? organizationName.trim() : undefined,
          }),
        });
        const eData = (await eRes.json()) as { ok?: boolean; ebarimt?: OrderEBarimtInfo };
        ebarimtInfo =
          eData.ok && eData.ebarimt
            ? eData.ebarimt
            : {
                recipientType,
                organizationTin: recipientType === "organization" ? organizationTin.trim() : undefined,
                organizationName: recipientType === "organization" ? organizationName.trim() || undefined : undefined,
                vatAmount,
                netAmount,
                receiptStatus: "pending_posapi",
              };
      } catch {
        ebarimtInfo = {
          recipientType,
          organizationTin: recipientType === "organization" ? organizationTin.trim() : undefined,
          organizationName: recipientType === "organization" ? organizationName.trim() || undefined : undefined,
          vatAmount,
          netAmount,
          receiptStatus: "pending_posapi",
        };
      }

      const order = placeOrder({
        paymentMethod,
        qpay: qpayInfo,
        ebarimt: ebarimtInfo,
        deliveryZoneId: selectedZone.id,
        deliveryZoneName: selectedZone.title,
        deliveryFee,
        subtotal: cartSubtotal,
        total,
        items: cart,
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          district: selectedZone.isPickup ? "Сүхбаатар дүүрэг" : district,
          address: selectedZone.isPickup ? LUSCINIA_CONFIG.storeLocation.address : address.trim(),
          notes: notes.trim() || undefined,
        },
      });

      router.push(`/orders?order=${order.orderNumber}`);
    } catch {
      setError("Захиалга бүртгэхэд алдаа гарлаа. Дахин оролдоно уу.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="ls-section" style={{ paddingTop: 40 }}>
      <div className="ls-container">
        <div style={{ marginBottom: 28 }}>
          <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
            LUSCINIA CHECKOUT · ХҮРГЭЛТ, QPAY, EBARIMT
          </div>
          <h1 className="ls-display" style={{ fontSize: "clamp(34px, 4vw, 48px)", margin: "8px 0 0", fontWeight: 500 }}>
            Захиалга баталгаажуулах
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="ls-grid-asymmetric-60-40" style={{ alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {/* 1. Delivery Zone */}
            <div className="ls-card" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <Truck size={18} style={{ color: "var(--burgundy)" }} />
                <strong style={{ fontSize: 16 }}>1. Хүргэлтийн бүс сонгох</strong>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {LUSCINIA_CONFIG.deliveryZones.map((zone) => {
                  const zoneFee = calculateDeliveryFee(zone.id, cartSubtotal);
                  const active = zone.id === deliveryZoneId;
                  return (
                    <label
                      key={zone.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 12,
                        padding: "14px 16px",
                        borderRadius: 10,
                        border: active ? "1.5px solid var(--burgundy)" : "1px solid var(--border-warm)",
                        background: active ? "#ffffff" : "var(--ivory-soft)",
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <input
                          type="radio"
                          name="deliveryZone"
                          value={zone.id}
                          checked={active}
                          onChange={() => {
                            setDeliveryZoneId(zone.id);
                            if (zone.id === "ub-shd") setDistrict("Сонгинохайрхан дүүрэг");
                            if (zone.id === "countryside") setDistrict("Орон нутаг");
                          }}
                          style={{ marginTop: 4, accentColor: "var(--burgundy)" }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{zone.title}</div>
                          <div style={{ fontSize: 12.5, color: "var(--ink-muted)", marginTop: 2 }}>{zone.note}</div>
                        </div>
                      </div>
                      <strong style={{ whiteSpace: "nowrap", fontSize: 14, color: zoneFee === 0 ? "var(--forest)" : "var(--espresso)" }}>
                        {zoneFee === 0 ? "Үнэгүй" : formatMnt(zoneFee)}
                      </strong>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 2. Customer info */}
            <div className="ls-card" style={{ padding: 24 }}>
              <strong style={{ fontSize: 16, display: "block", marginBottom: 14 }}>
                2. Хүлээн авагчийн мэдээлэл
              </strong>
              <div className="ls-grid-2" style={{ gap: 14 }}>
                <div>
                  <label htmlFor="checkout-name" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Хүлээн авагчийн нэр *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    className="ls-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Овог, нэр"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Утасны дугаар *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    className="ls-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="89003184"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-email" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Имэйл хаяг (eBarimt илгээх)
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    className="ls-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>
                {!selectedZone.isPickup && (
                  <div>
                    <label htmlFor="checkout-district" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                      Дүүрэг / Аймаг *
                    </label>
                    <select
                      id="checkout-district"
                      className="ls-select"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    >
                      {LUSCINIA_CONFIG.ubDistricts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {!selectedZone.isPickup && (
                <div style={{ marginTop: 14 }}>
                  <label htmlFor="checkout-address" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                    Дэлгэрэнгүй хаяг (хороо, байр, орц, давхар, тоот) *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    className="ls-input"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Жишээ: 1-р хороо, The One Residence, 26Д байр, 1 тоот"
                  />
                </div>
              )}

              <div style={{ marginTop: 14 }}>
                <label htmlFor="checkout-notes" style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                  Нэмэлт тайлбар (сонголттой)
                </label>
                <textarea
                  id="checkout-notes"
                  className="ls-textarea"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Хүргэлтийн цаг эсвэл бэлгийн савлагааны тэмдэглэл..."
                />
              </div>
            </div>

            {/* 3. Payment Method (QPay) */}
            <div className="ls-card" style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <CreditCard size={18} style={{ color: "var(--burgundy)" }} />
                <strong style={{ fontSize: 16 }}>3. Төлбөрийн хэлбэр</strong>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10, marginBottom: 16 }}>
                {[
                  { key: "qpay" as const, label: "QPay", icon: QrCode },
                  { key: "bank_transfer" as const, label: "Банкны шилжүүлэг", icon: Building },
                  { key: "store_pickup_pay" as const, label: "Дэлгүүр дээр төлөх", icon: Store },
                ].map((pm) => {
                  const Icon = pm.icon;
                  const active = paymentMethod === pm.key;
                  return (
                    <button
                      key={pm.key}
                      type="button"
                      onClick={() => setPaymentMethod(pm.key)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        minHeight: 46,
                        padding: "10px 14px",
                        borderRadius: 10,
                        border: active ? "1.5px solid var(--burgundy)" : "1px solid var(--border-warm)",
                        background: active ? "var(--burgundy)" : "#ffffff",
                        color: active ? "var(--ivory)" : "var(--espresso)",
                        fontSize: 13.5,
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      <Icon size={15} />
                      <span>{pm.label}</span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === "qpay" && <QPayPanel amount={total} />}
              {paymentMethod === "bank_transfer" && (
                <div style={{ padding: 14, borderRadius: 10, background: "var(--ivory)", fontSize: 13.5, color: "var(--ink-muted)" }}>
                  Захиалга бүртгэгдсэний дараа шилжүүлгийн утга дээр захиалгын дугаар болон утасны дугаараа бичнэ үү. Лавлах утас: <strong>{LUSCINIA_CONFIG.phone}</strong>.
                </div>
              )}
              {paymentMethod === "store_pickup_pay" && (
                <div style={{ padding: 14, borderRadius: 10, background: "var(--ivory)", fontSize: 13.5, color: "var(--ink-muted)" }}>
                  {LUSCINIA_CONFIG.storeLocation.address} хаягаас бүтээгдэхүүнээ шалгаж авахдаа бэлэн болон картаар төлөх боломжтой.
                </div>
              )}
            </div>

            {/* 4. eBarimt */}
            <EBarimtSelector
              recipientType={recipientType}
              organizationTin={organizationTin}
              organizationName={organizationName}
              totalAmount={total}
              onChangeType={setRecipientType}
              onChangeTin={setOrganizationTin}
              onChangeOrgName={setOrganizationName}
            />
          </div>

          {/* Order Summary Sidebar */}
          <aside className="ls-card" style={{ padding: 26, position: "sticky", top: 90 }}>
            <div className="ls-eyebrow" style={{ color: "var(--burgundy)", marginBottom: 6 }}>
              ЗАХИАЛГЫН ЖАГСААЛТ ({cart.reduce((s, i) => s + i.quantity, 0)})
            </div>
            <h2 className="ls-display" style={{ fontSize: 28, margin: "0 0 18px", fontWeight: 500 }}>
              Нийт дүн
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 18, maxHeight: 280, overflowY: "auto" }}>
              {cart.map((it) => (
                <div key={it.productId} style={{ display: "flex", justifyContent: "space-between", gap: 10, fontSize: 13.5 }}>
                  <span style={{ color: "var(--espresso)" }}>
                    {it.name} <strong>× {it.quantity}</strong>
                  </span>
                  <strong style={{ whiteSpace: "nowrap" }}>{formatMnt(it.price * it.quantity)}</strong>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid var(--border-warm)", paddingTop: 14, display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
                <strong>{formatMnt(cartSubtotal)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--ink-muted)" }}>Хүргэлт</span>
                <strong style={{ color: deliveryFee === 0 ? "var(--forest)" : undefined }}>
                  {deliveryFee === 0 ? "Үнэгүй (0₮)" : formatMnt(deliveryFee)}
                </strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 12,
                  marginTop: 4,
                  borderTop: "1px solid var(--border-warm)",
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                <span>Нийт төлөх</span>
                <span style={{ color: "var(--burgundy)" }}>{formatMnt(total)}</span>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                style={{
                  marginTop: 16,
                  padding: "11px 14px",
                  borderRadius: 8,
                  background: "rgba(87, 28, 42, 0.1)",
                  border: "1px solid var(--burgundy)",
                  color: "var(--burgundy)",
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="ls-btn ls-btn-primary"
              style={{ width: "100%", marginTop: 20 }}
            >
              {submitting ? "Захиалга бүртгэж байна..." : "Захиалга баталгаажуулах"}
              <ArrowRight size={15} />
            </button>
          </aside>
        </form>
      </div>
    </section>
  );
}
