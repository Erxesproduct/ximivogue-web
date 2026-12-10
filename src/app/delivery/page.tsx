import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, ShieldCheck, Truck } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "Хүргэлтийн мэдээлэл | XIMIVOGUE Mongolia",
  description:
    "XIMIVOGUE Mongolia хүргэлтийн үнэ (7,700₮, 2–3 өдөр) болон Содон бөмбөгөр, Tara Center салбараас өөрөө авах нөхцөл.",
};

export default function DeliveryPage() {
  return (
    <div className="container" style={{ paddingTop: 102, paddingBottom: 76, maxWidth: 960 }}>
      <span className="pill-badge" style={{ background: "#DFF7E8", color: "#2A724B", marginBottom: 10 }}>
        <Truck size={13} /> DELIVERY &amp; PICKUP
      </span>
      <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4.2vw, 48px)", margin: "0 0 12px" }}>
        Хүргэлт ба салбараас авах журам
      </h1>
      <p style={{ fontSize: 15.5, color: "var(--cocoa-soft)", lineHeight: 1.7, marginBottom: 28 }}>
        {STORE_CONFIG.deliveryTimeframe}
      </p>

      <div style={{ display: "grid", gap: 14, marginBottom: 32 }}>
        {STORE_CONFIG.deliveryZones.map((zone) => (
          <div
            key={zone.id}
            style={{
              background: "#FFFFFF",
              border: "1.5px solid var(--line-soft)",
              borderRadius: 24,
              padding: 22,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 14,
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div>
              <h2 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 800 }}>{zone.title}</h2>
              <p style={{ margin: "0 0 6px", fontSize: 14, color: "var(--cocoa-soft)" }}>
                {zone.description}
              </p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--berry)", fontWeight: 700 }}>
                <Clock size={13} /> {zone.eta}
              </span>
            </div>
            <strong className="font-price" style={{ fontSize: 22, color: "var(--berry)" }}>
              {zone.fee === 0 ? "Үнэгүй" : formatMnt(zone.fee)}
            </strong>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: 24,
          borderRadius: 24,
          background: "linear-gradient(135deg, #FFE2EC, #FFF3CC)",
          border: "2px solid #FFFFFF",
          marginBottom: 28,
          display: "grid",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 15.5 }}>
          <ShieldCheck size={18} color="var(--berry)" /> Хүргэлт ба цуцлалтын журам
        </div>
        <p style={{ margin: 0, fontSize: 14.5, color: "var(--cocoa-soft)", lineHeight: 1.7 }}>
          {STORE_CONFIG.paymentRule}
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {STORE_CONFIG.branches.map((br) => (
          <div
            key={br.id}
            style={{
              background: "#FFFFFF",
              border: "1.5px solid var(--line-soft)",
              borderRadius: 22,
              padding: 20,
              display: "grid",
              gap: 6,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800 }}>
              <MapPin size={16} color="var(--berry)" /> {br.name}
            </div>
            <div style={{ fontSize: 13.5, color: "var(--cocoa-soft)" }}>{br.address}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--berry-dark)" }}>
              {br.hours} {br.closedNote ? `· ${br.closedNote}` : ""}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 28 }}>
        <Link href="/products" className="btn-jelly btn-jelly-pink">
          Бүх бараа үзэх
        </Link>
      </div>
    </div>
  );
}
