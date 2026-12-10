"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    subtotal,
    deliveryFee,
    setCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!cartOpen) return null;

  return (
    <>
      <div className="overlay-backdrop" onClick={() => setCartOpen(false)} />
      <aside className="drawer-panel" aria-label="Миний сагс">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 20px",
            borderBottom: "1.5px solid var(--line-soft)",
            background: "linear-gradient(135deg, #FFEBF2, #FFF9EE)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <ShoppingBag size={18} color="var(--berry)" />
            <strong className="font-playful" style={{ fontSize: 17 }}>
              Миний сагс ({cart.reduce((s, i) => s + i.quantity, 0)})
            </strong>
          </div>
          <button
            type="button"
            className="capsule-icon-btn"
            style={{ width: 34, height: 34 }}
            onClick={() => setCartOpen(false)}
            aria-label="Хаах"
          >
            <X size={17} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 18 }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "64px 16px" }}>
              <p style={{ color: "var(--cocoa-soft)", marginBottom: 18, fontSize: 15 }}>
                Таны сагс одоогоор хоосон байна.
              </p>
              <Link
                href="/products"
                className="btn-jelly btn-jelly-pink"
                onClick={() => setCartOpen(false)}
              >
                Бүх бараа үзэх
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "74px minmax(0, 1fr)",
                    gap: 12,
                    padding: 12,
                    borderRadius: 18,
                    background: "#FFFFFF",
                    border: "1.5px solid var(--line-soft)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 74,
                      height: 74,
                      borderRadius: 14,
                      overflow: "hidden",
                      background: "#FFF4F8",
                    }}
                  >
                    {item.image && (
                      <Image src={item.image} alt={item.name} fill sizes="74px" style={{ objectFit: "cover" }} />
                    )}
                  </div>

                  <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                    <Link
                      href={`/products/${item.productId}`}
                      onClick={() => setCartOpen(false)}
                      style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.35 }}
                    >
                      {item.name}
                    </Link>

                    <div
                      style={{
                        marginTop: "auto",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          borderRadius: 999,
                          border: "1.5px solid var(--line-strong)",
                          background: "var(--vanilla)",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none" }}
                          aria-label="Хасах"
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ minWidth: 24, textAlign: "center", fontSize: 12.5, fontWeight: 700 }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1, item.variantId)
                          }
                          style={{ width: 28, height: 28, border: "none", background: "none" }}
                          aria-label="Нэмэх"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <strong className="font-price" style={{ fontSize: 13.5, color: "var(--berry)" }}>
                          {formatMnt(item.unitPrice * item.quantity)}
                        </strong>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          style={{ border: "none", background: "none", color: "var(--cocoa-soft)", padding: 4 }}
                          aria-label="Устгах"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              padding: 20,
              borderTop: "1.5px solid var(--line-soft)",
              background: "#FFFFFF",
              display: "grid",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, color: "var(--cocoa-soft)" }}>
              <span>Барааны дүн</span>
              <span className="font-price">{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--cocoa-soft)" }}>
              <span>Хүргэлт (2–3 өдөр)</span>
              <span className="font-price">{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</span>
            </div>
            <div
              className="font-price"
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 17,
                fontWeight: 800,
                paddingTop: 8,
                borderTop: "1px dashed var(--line-strong)",
              }}
            >
              <span>Нийт</span>
              <span style={{ color: "var(--berry)" }}>{formatMnt(subtotal + deliveryFee)}</span>
            </div>
            <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)" }}>
              {STORE_CONFIG.deliveryTimeframe}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
              <Link
                href="/cart"
                className="btn-jelly btn-jelly-cream"
                style={{ minHeight: 42, padding: "0 14px" }}
                onClick={() => setCartOpen(false)}
              >
                Сагс
              </Link>
              <Link
                href="/checkout"
                className="btn-jelly btn-jelly-pink"
                style={{ minHeight: 42, padding: "0 14px" }}
                onClick={() => setCartOpen(false)}
              >
                Захиалах
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
