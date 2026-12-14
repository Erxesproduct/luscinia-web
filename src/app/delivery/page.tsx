import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Truck } from "lucide-react";
import { LUSCINIA_CONFIG } from "@/lib/store-config";
import { formatMnt } from "@/lib/catalog";

export const metadata = {
  title: "Хүргэлт ба захиалгын нөхцөл — Luscinia",
  description: "Luscinia дэлгүүрийн Улаанбаатар хот доторх болон орон нутгийн хүргэлтийн бүс, тариф, захиалгын төлөвүүд.",
};

export default function DeliveryPage() {
  return (
    <section className="ls-section" style={{ paddingTop: 48 }}>
      <div className="ls-container">
        <div style={{ maxWidth: 680, marginBottom: 38 }}>
          <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>
            ХҮРГЭЛТ, ТӨЛБӨР & БУЦААЛТЫН НӨХЦӨЛ
          </div>
          <h1 className="ls-display" style={{ fontSize: "clamp(36px, 4.4vw, 54px)", margin: "8px 0 12px", fontWeight: 500 }}>
            Хүргэлтийн бүс ба тариф
          </h1>
          <p style={{ margin: 0, fontSize: 15, color: "var(--ink-muted)" }}>
            Luscinia.mn албан ёсны хүргэлтийн тариф, үнэгүй хүргэлтийн босго болон захиалгын төлөвийн дараалал.
          </p>
        </div>

        <div className="ls-grid-2" style={{ gap: 20, marginBottom: 44 }}>
          {LUSCINIA_CONFIG.deliveryZones.map((zone) => (
            <div key={zone.id} className="ls-card" style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  {zone.isPickup ? (
                    <MapPin size={18} style={{ color: "var(--forest)" }} />
                  ) : (
                    <Truck size={18} style={{ color: "var(--burgundy)" }} />
                  )}
                  <h2 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>{zone.title}</h2>
                </div>
                <strong style={{ fontSize: 16, color: zone.fee === 0 ? "var(--forest)" : "var(--burgundy)", whiteSpace: "nowrap" }}>
                  {zone.fee === 0 ? "Үнэгүй" : formatMnt(zone.fee)}
                </strong>
              </div>
              <p style={{ fontSize: 14, color: "var(--espresso)", margin: "0 0 8px" }}>{zone.note}</p>
              <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                <div><strong>Хамрах хүрээ:</strong> {zone.coverage}</div>
                <div style={{ marginTop: 4 }}><strong>Хугацаа:</strong> {zone.eta}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Status Workflow */}
        <div className="ls-card" style={{ padding: 28, marginBottom: 28 }}>
          <div className="ls-eyebrow" style={{ color: "var(--burgundy)", marginBottom: 8 }}>
            ЗАХИАЛГЫН ТӨЛӨВИЙН ДАРААЛАЛ
          </div>
          <h2 className="ls-display" style={{ fontSize: 32, margin: "0 0 20px", fontWeight: 500 }}>
            Таны захиалга хэрхэн баталгааждаг вэ?
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
            {LUSCINIA_CONFIG.orderStatuses.filter((s) => s.step > 0).map((st) => (
              <div key={st.key} style={{ padding: 16, borderRadius: 10, background: "#ffffff", border: "1px solid var(--border-warm)" }}>
                <div className="ls-eyebrow" style={{ color: "var(--burgundy)" }}>Алхам 0{st.step}</div>
                <div style={{ fontSize: 15, fontWeight: 700, marginBlock: "6px 4px" }}>{st.label}</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)", lineHeight: 1.55 }}>{st.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Return policy */}
        <div className="ls-card" style={{ padding: 24, display: "flex", gap: 14, alignItems: "flex-start" }}>
          <ShieldCheck size={22} style={{ color: "var(--burgundy)", flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong style={{ fontSize: 15, display: "block", marginBottom: 6 }}>Буцаалт ба солилтын нөхцөл</strong>
            <p style={{ margin: "0 0 14px", fontSize: 14, color: "var(--ink-muted)", lineHeight: 1.7 }}>
              {LUSCINIA_CONFIG.returnPolicyNote}
            </p>
            <Link href="/products" className="ls-btn ls-btn-primary">
              Бүтээгдэхүүн сонгох <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
