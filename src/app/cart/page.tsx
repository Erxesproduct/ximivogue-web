"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const {
    cart,
    subtotal,
    selectedZoneId,
    setSelectedZoneId,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const activeZone =
    STORE_CONFIG.deliveryZones.find((z) => z.id === selectedZoneId) ||
    STORE_CONFIG.deliveryZones[0];
  const fee = cart.length === 0 ? 0 : activeZone.fee;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "120px 24px 84px", textAlign: "center" }}>
        <span className="pill-badge" style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 10 }}>
          SHOPPING BAG
        </span>
        <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "0 0 12px" }}>
          Таны сагс хоосон байна
        </h1>
        <p style={{ color: "var(--cocoa-soft)", marginBottom: 24 }}>
          1,228 хөөрхөн бүтээгдэхүүнээс дуртайгаа сонгоод сагсандаа нэмээрэй!
        </p>
        <Link href="/products" className="btn-jelly btn-jelly-pink">
          Бүх бараа үзэх <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 102, paddingBottom: 72 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 12,
          paddingBottom: 18,
          borderBottom: "1.5px dashed var(--line-strong)",
          marginBottom: 24,
        }}
      >
        <div>
          <span className="pill-badge" style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 8 }}>
            SHOPPING BAG
          </span>
          <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: 0 }}>
            Миний сагс ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          style={{ border: "none", background: "none", color: "var(--cocoa-soft)", fontSize: 13.5, fontWeight: 700 }}
        >
          Сагс цэвэрлэх
        </button>
      </div>

      <div
        className="split-2"
        style={{ gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 0.78fr)", alignItems: "start" }}
      >
        <div style={{ display: "grid", gap: 14 }}>
          {cart.map((item) => (
            <div key={`${item.productId}-${item.variantId || "base"}`} className="cart-row">
              <div
                style={{
                  position: "relative",
                  width: 88,
                  height: 88,
                  borderRadius: 16,
                  overflow: "hidden",
                  background: "#FFF4F8",
                }}
              >
                {item.image && (
                  <Image src={item.image} alt={item.name} fill sizes="88px" style={{ objectFit: "cover" }} />
                )}
              </div>

              <div style={{ minWidth: 0 }}>
                <Link href={`/products/${item.productId}`} style={{ fontSize: 15, fontWeight: 700, display: "block" }}>
                  {item.name}
                </Link>
                <div className="font-price" style={{ fontSize: 13, color: "var(--cocoa-soft)", marginTop: 6 }}>
                  Нэгж үнэ: {formatMnt(item.unitPrice)}
                </div>
              </div>

              <div className="cart-row-price" style={{ display: "grid", gap: 10, justifyItems: "end" }}>
                <strong className="font-price" style={{ fontSize: 16.5, color: "var(--berry)" }}>
                  {formatMnt(item.unitPrice * item.quantity)}
                </strong>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      display: "inline-flex",
                      borderRadius: 999,
                      border: "1.5px solid var(--line-strong)",
                      background: "var(--vanilla)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                      style={{ width: 32, height: 32, border: "none", background: "none" }}
                      aria-label="Хасах"
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ minWidth: 26, display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700 }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                      style={{ width: 32, height: 32, border: "none", background: "none" }}
                      aria-label="Нэмэх"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.variantId)}
                    style={{ border: "none", background: "none", color: "var(--cocoa-soft)", padding: 6 }}
                    aria-label="Устгах"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: "#FFFFFF",
            border: "2px solid var(--line-soft)",
            borderRadius: 28,
            padding: 24,
            boxShadow: "var(--shadow-card)",
            display: "grid",
            gap: 14,
          }}
        >
          <h2 className="font-playful" style={{ fontSize: 22, margin: 0 }}>
            Захиалгын тооцоо
          </h2>

          <div>
            <label htmlFor="cart-zone" style={{ display: "block", fontSize: 12.5, fontWeight: 800, marginBottom: 6 }}>
              Хүргэлт / Салбар сонгох
            </label>
            <select
              id="cart-zone"
              value={selectedZoneId}
              onChange={(e) => setSelectedZoneId(e.target.value)}
              className="cute-input"
            >
              {STORE_CONFIG.deliveryZones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.title} ({z.fee === 0 ? "Үнэгүй" : formatMnt(z.fee)})
                </option>
              ))}
            </select>
            <div style={{ fontSize: 12, color: "var(--cocoa-soft)", marginTop: 6 }}>
              {activeZone.description}
            </div>
          </div>

          <div style={{ display: "grid", gap: 8, paddingTop: 10, borderTop: "1.5px dashed var(--line-soft)", fontSize: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Барааны дүн</span>
              <span className="font-price">{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Хүргэлт</span>
              <span className="font-price">{fee === 0 ? "Үнэгүй" : formatMnt(fee)}</span>
            </div>
            <div
              className="font-price"
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 18,
                fontWeight: 800,
                paddingTop: 10,
                borderTop: "1.5px dashed var(--line-strong)",
              }}
            >
              <span>Нийт дүн</span>
              <span style={{ color: "var(--berry)" }}>{formatMnt(subtotal + fee)}</span>
            </div>
          </div>

          <Link href="/checkout" className="btn-jelly btn-jelly-pink" style={{ width: "100%" }}>
            Захиалах <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
