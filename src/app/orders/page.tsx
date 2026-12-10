"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ClipboardList, Clock, MapPin, Phone } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

function OrdersContent() {
  const { orders } = useStore();
  const searchParams = useSearchParams();
  const newOrderNo = searchParams.get("new");

  if (orders.length === 0) {
    return (
      <div className="container" style={{ padding: "120px 24px 84px", textAlign: "center" }}>
        <ClipboardList size={38} color="var(--berry)" style={{ margin: "0 auto 12px" }} />
        <h1 className="font-playful" style={{ fontSize: 34, margin: "0 0 12px" }}>
          Одоогоор бүртгэгдсэн захиалга алга
        </h1>
        <Link href="/products" className="btn-jelly btn-jelly-pink">
          Бүх бараа үзэх
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 102, paddingBottom: 72 }}>
      {newOrderNo && (
        <div
          style={{
            marginBottom: 24,
            padding: 22,
            borderRadius: 26,
            background: "linear-gradient(135deg, #FFE2EC, #EFE6FF)",
            border: "2px solid #FFFFFF",
            boxShadow: "var(--shadow-card)",
            display: "grid",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 800, color: "var(--berry-dark)" }}>
            <CheckCircle2 size={20} /> Захиалга #{newOrderNo} амжилттай бүртгэгдлээ (Төлбөр хүлээгдэж байна)
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--cocoa-soft)" }}>
            {STORE_CONFIG.deliveryTimeframe} {STORE_CONFIG.paymentRule} Лавлах утас:{" "}
            <strong style={{ color: "var(--cocoa)" }}>{STORE_CONFIG.phone}</strong>
          </p>
        </div>
      )}

      <span className="pill-badge" style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 8 }}>
        ORDER RECEIPTS
      </span>
      <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "0 0 24px" }}>
        Миний захиалгууд ({orders.length})
      </h1>

      <div style={{ display: "grid", gap: 18 }}>
        {orders.map((order) => {
          const statusMeta = STORE_CONFIG.orderStatuses[order.status];
          return (
            <article
              key={order.orderNumber}
              style={{
                background: "#FFFFFF",
                border:
                  order.orderNumber === newOrderNo
                    ? "2px solid var(--berry)"
                    : "1.5px solid var(--line-soft)",
                borderRadius: 26,
                padding: 24,
                boxShadow: "var(--shadow-card)",
                display: "grid",
                gap: 14,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  paddingBottom: 14,
                  borderBottom: "1.5px dashed var(--line-soft)",
                }}
              >
                <div>
                  <strong style={{ fontSize: 17 }}>Захиалга #{order.orderNumber}</strong>
                  <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 2 }}>
                    {new Date(order.createdAt).toLocaleString("mn-MN")}
                  </div>
                </div>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 14px",
                    borderRadius: 999,
                    background: "#FFE2EC",
                    color: "var(--berry-dark)",
                    fontSize: 12.5,
                    fontWeight: 800,
                  }}
                >
                  <Clock size={14} /> {statusMeta.label}
                </span>
              </div>

              <div style={{ fontSize: 13, color: "var(--cocoa-soft)" }}>{statusMeta.description}</div>

              <div style={{ display: "grid", gap: 8 }}>
                {order.items.map((item) => (
                  <div
                    key={`${order.orderNumber}-${item.productId}-${item.variantId || "base"}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      fontSize: 14,
                      paddingBottom: 6,
                      borderBottom: "1px dashed var(--line-soft)",
                    }}
                  >
                    <span>
                      {item.name} × <strong>{item.quantity}</strong>
                    </span>
                    <strong className="font-price">{formatMnt(item.unitPrice * item.quantity)}</strong>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: 14,
                  paddingTop: 6,
                  fontSize: 13.5,
                }}
              >
                <div style={{ display: "grid", gap: 4, color: "var(--cocoa-soft)" }}>
                  <strong style={{ color: "var(--cocoa)" }}>Хүлээн авагч &amp; Хаяг</strong>
                  <span>{order.customerName}</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <Phone size={13} /> {order.phone}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <MapPin size={13} /> {order.deliveryZoneTitle}: {order.address}
                  </span>
                </div>

                <div className="font-price" style={{ display: "grid", gap: 4, justifyItems: "end" }}>
                  <div style={{ color: "var(--cocoa-soft)" }}>Барааны дүн: {formatMnt(order.subtotal)}</div>
                  <div style={{ color: "var(--cocoa-soft)" }}>
                    Хүргэлт: {order.deliveryFee === 0 ? "Үнэгүй" : formatMnt(order.deliveryFee)}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "var(--berry)" }}>
                    Нийт: {formatMnt(order.total)}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "120px 24px" }}>Ачаалж байна...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
