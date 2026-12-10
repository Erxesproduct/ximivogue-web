"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Check,
  ChevronRight,
  Expand,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { XIMI_CATEGORIES, formatMnt, getEffectivePricing } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const images = product.images.length > 0 ? product.images : [product.thumbnail].filter(Boolean);
  const [activeImage, setActiveImage] = useState(images[0] || "");
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const selectedVariant = product.variants[selectedVariantIdx];
  const pricing = getEffectivePricing(product);
  const wishlisted = isWishlisted(product.id);
  const meta = XIMI_CATEGORIES.find((c) => c.slug === product.groupSlug);

  const handleAdd = () => {
    addToCart(product, qty, selectedVariant);
  };

  return (
    <div className="container" style={{ paddingTop: 98, paddingBottom: 92 }}>
      <nav
        aria-label="Замчлал"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 6,
          fontSize: 12.5,
          color: "var(--cocoa-soft)",
          marginBottom: 20,
        }}
      >
        <Link href="/">Нүүр</Link>
        <ChevronRight size={13} />
        <Link href="/products">Дэлгүүр</Link>
        {meta && (
          <>
            <ChevronRight size={13} />
            <Link href={`/products?group=${meta.slug}`}>{meta.label}</Link>
          </>
        )}
        <ChevronRight size={13} />
        <span style={{ color: "var(--cocoa)", fontWeight: 700 }}>{product.name}</span>
      </nav>

      <div className="split-2" style={{ alignItems: "start", gap: 36 }}>
        {/* Left: Pastel Framed Gallery + Zoom */}
        <div style={{ display: "grid", gap: 12 }}>
          <div
            style={{
              position: "relative",
              aspectRatio: "1 / 1",
              borderRadius: 30,
              overflow: "hidden",
              background: meta?.pastelBg || "#FFF4F8",
              border: "2px solid #FFFFFF",
              boxShadow: "var(--shadow-bubble)",
            }}
          >
            {activeImage && (
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 960px) 100vw, 48vw"
                style={{ objectFit: "cover", cursor: "zoom-in" }}
                onClick={() => setZoomOpen(true)}
              />
            )}
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              style={{
                position: "absolute",
                right: 14,
                bottom: 14,
                zIndex: 2,
                padding: "8px 14px",
                borderRadius: 999,
                border: "1.5px solid #FFFFFF",
                background: "rgba(255, 249, 238, 0.94)",
                fontSize: 12,
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <Expand size={14} /> Томруулах
            </button>
          </div>

          {images.length > 1 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {images.slice(0, 6).map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  style={{
                    position: "relative",
                    width: 72,
                    height: 72,
                    borderRadius: 16,
                    overflow: "hidden",
                    padding: 0,
                    border:
                      activeImage === img
                        ? "2.5px solid var(--berry)"
                        : "1.5px solid var(--line-strong)",
                    background: "#FFFFFF",
                  }}
                >
                  <Image src={img} alt={`${product.name} ${i + 1}`} fill sizes="72px" style={{ objectFit: "cover" }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Clear Purchase Panel */}
        <div style={{ display: "grid", gap: 18 }}>
          <div>
            {meta && (
              <span
                className="pill-badge"
                style={{ background: meta.pastelBg, color: meta.badgeText, marginBottom: 10 }}
              >
                {meta.label}
              </span>
            )}
            <h1
              className="font-playful"
              style={{ fontSize: "clamp(26px, 3.2vw, 38px)", margin: "0 0 12px", lineHeight: 1.15 }}
            >
              {product.name}
            </h1>

            <div className="font-price" style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
              <strong style={{ fontSize: 28, fontWeight: 800, color: "var(--berry)" }}>
                {formatMnt(pricing.currentPrice)}
              </strong>
              {pricing.originalPrice !== null && (
                <>
                  <span style={{ fontSize: 16, color: "var(--cocoa-soft)", textDecoration: "line-through" }}>
                    {formatMnt(pricing.originalPrice)}
                  </span>
                  <span
                    style={{
                      background: "var(--berry)",
                      color: "#FFFFFF",
                      fontSize: 12,
                      fontWeight: 800,
                      padding: "3px 10px",
                      borderRadius: 999,
                    }}
                  >
                    -{pricing.discountPercent}%
                  </span>
                </>
              )}
            </div>

            <div
              style={{
                marginTop: 12,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 13px",
                borderRadius: 999,
                background: product.inStock ? "#DFF7E8" : "#FFE4EE",
                color: product.inStock ? "#2A724B" : "var(--berry-dark)",
                fontSize: 12.5,
                fontWeight: 800,
              }}
            >
              <Check size={14} /> {product.inStock ? "Бэлэн байгаа" : "Одоогоор дууссан"}
            </div>
          </div>

          {product.variants.length > 0 && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 8 }}>Сонголт</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {product.variants.map((v, idx) => (
                  <button
                    key={String(v.id)}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`pastel-pill ${selectedVariantIdx === idx ? "active" : ""}`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: 999,
                border: "1.5px solid var(--line-strong)",
                background: "#FFFFFF",
                height: 48,
              }}
            >
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                style={{ width: 42, height: 48, border: "none", background: "none" }}
                aria-label="Хасах"
              >
                <Minus size={15} />
              </button>
              <span style={{ minWidth: 34, textAlign: "center", fontWeight: 800, fontSize: 15 }}>
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                style={{ width: 42, height: 48, border: "none", background: "none" }}
                aria-label="Нэмэх"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock || pricing.currentPrice === null}
              onClick={handleAdd}
              className="btn-jelly btn-jelly-pink"
              style={{ flex: "1 1 200px" }}
            >
              <ShoppingBag size={16} /> {product.inStock ? "Сагсанд нэмэх" : "Дууссан"}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Хадгалах"
              className="capsule-icon-btn"
              style={{
                width: 48,
                height: 48,
                background: wishlisted ? "var(--berry)" : "#FFFFFF",
                color: wishlisted ? "#FFFFFF" : "var(--cocoa)",
                borderColor: "var(--line-strong)",
              }}
            >
              <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          {product.description && (
            <div
              style={{
                padding: 20,
                borderRadius: 22,
                background: "#FFFFFF",
                border: "1.5px solid var(--line-soft)",
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 800, color: "var(--berry)", letterSpacing: "0.1em", marginBottom: 8 }}>
                БҮТЭЭГДЭХҮҮНИЙ ТАЙЛБАР
              </div>
              <p style={{ margin: 0, fontSize: 14, color: "var(--cocoa-soft)", lineHeight: 1.75, whiteSpace: "pre-line" }}>
                {product.description}
              </p>
            </div>
          )}

          <div
            style={{
              padding: 20,
              borderRadius: 22,
              background: "linear-gradient(135deg, #FFEBF2, #F4ECFF)",
              border: "1.5px solid #FFFFFF",
              display: "grid",
              gap: 10,
              fontSize: 13.5,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800 }}>
              <Truck size={17} color="var(--berry)" /> Хүргэлт &amp; Салбараас авах
            </div>
            <div style={{ color: "var(--cocoa-soft)", lineHeight: 1.6 }}>
              • {STORE_CONFIG.deliveryTimeframe}
              <br />
              • Улаанбаатар хот доторх хүргэлт: <strong>7,700₮</strong>
              <br />• {STORE_CONFIG.paymentRule}
            </div>
            <div style={{ display: "grid", gap: 4, fontSize: 12.5, color: "var(--cocoa)" }}>
              {STORE_CONFIG.branches.map((br) => (
                <div key={br.id} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <MapPin size={14} color="var(--berry)" style={{ flexShrink: 0 }} />
                  <span>
                    <strong>{br.name}:</strong> {br.hours}
                    {br.closedNote ? ` (${br.closedNote})` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: 72 }}>
          <span className="pill-badge" style={{ background: "#FFF3CC", color: "#8F650E", marginBottom: 8 }}>
            YOU MIGHT ALSO LOVE
          </span>
          <h2 className="font-playful" style={{ fontSize: "clamp(26px, 3vw, 36px)", margin: "0 0 22px" }}>
            Төстэй хөөрхөн бүтээгдэхүүнүүд
          </h2>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Add Bar */}
      <div className="mobile-sticky-pdp">
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {product.name}
          </div>
          <strong className="font-price" style={{ fontSize: 16, color: "var(--berry)" }}>
            {formatMnt(pricing.currentPrice)}
          </strong>
        </div>
        <button
          type="button"
          disabled={!product.inStock || pricing.currentPrice === null}
          onClick={handleAdd}
          className="btn-jelly btn-jelly-pink"
          style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
        >
          <ShoppingBag size={14} /> Сагслах
        </button>
      </div>

      {/* Image Zoom Lightbox */}
      {zoomOpen && activeImage && (
        <div
          onClick={() => setZoomOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 110,
            background: "rgba(85, 70, 78, 0.86)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Хаах"
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: "none",
              background: "#FFFFFF",
              display: "grid",
              placeItems: "center",
            }}
          >
            <X size={20} />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(740px, 92vw)",
              height: "min(82vh, 760px)",
              borderRadius: 28,
              overflow: "hidden",
              background: "#FFF9EE",
            }}
          >
            <Image src={activeImage} alt={product.name} fill sizes="92vw" style={{ objectFit: "contain" }} />
          </div>
        </div>
      )}
    </div>
  );
}
