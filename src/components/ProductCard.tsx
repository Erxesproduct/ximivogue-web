"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { XIMI_CATEGORIES, formatMnt, getEffectivePricing } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [hovered, setHovered] = useState(false);
  const pricing = getEffectivePricing(product);
  const wishlisted = isWishlisted(product.id);
  const catMeta = XIMI_CATEGORIES.find((c) => c.slug === product.groupSlug);
  const defaultVariant = product.variants[0];

  return (
    <article
      className="product-card"
      onMouseEnter={() => {
        if (!hovered && product.hoverImage) setHovered(true);
      }}
    >
      <div className="product-media">
        <Link
          href={`/products/${product.id}`}
          style={{ display: "block", position: "relative", width: "100%", height: "100%" }}
        >
          {product.thumbnail && (
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              sizes="(max-width: 680px) 50vw, (max-width: 1100px) 33vw, 25vw"
              priority={priority}
              className="img-primary"
              style={{ objectFit: "cover" }}
            />
          )}
          {hovered && product.hoverImage && (
            <Image
              src={product.hoverImage}
              alt={`${product.name} нэмэлт зураг`}
              fill
              sizes="(max-width: 680px) 50vw, (max-width: 1100px) 33vw, 25vw"
              className="img-hover"
              style={{ objectFit: "cover" }}
            />
          )}
        </Link>

        {/* Genuine Sale or Out of Stock Pill ONLY */}
        <div
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            zIndex: 2,
            display: "flex",
            flexWrap: "wrap",
            gap: 5,
            pointerEvents: "none",
          }}
        >
          {pricing.isOnSale && (
            <span
              className="font-price"
              style={{
                background: "linear-gradient(135deg, #FF6E9D, #D94F80)",
                color: "#FFFFFF",
                fontSize: 11,
                fontWeight: 800,
                padding: "4px 10px",
                borderRadius: 999,
                boxShadow: "0 4px 12px rgba(217, 79, 128, 0.3)",
              }}
            >
              -{pricing.discountPercent}%
            </span>
          )}
          {!product.inStock && (
            <span
              style={{
                background: "rgba(255, 249, 238, 0.94)",
                border: "1px solid var(--line-strong)",
                color: "var(--cocoa-soft)",
                fontSize: 10.5,
                fontWeight: 700,
                padding: "4px 9px",
                borderRadius: 999,
              }}
            >
              Дууссан
            </span>
          )}
        </div>

        {/* Small Floating Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? "Хадгалснаас хасах" : "Хадгалах"}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 2,
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: wishlisted ? "var(--berry)" : "rgba(255, 255, 255, 0.92)",
            border: "1.5px solid var(--line-soft)",
            color: wishlisted ? "#FFFFFF" : "var(--cocoa)",
            display: "grid",
            placeItems: "center",
            boxShadow: "0 4px 12px rgba(85, 70, 78, 0.08)",
          }}
        >
          <Heart size={15} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="product-body">
        {catMeta && (
          <span
            style={{
              display: "inline-block",
              width: "fit-content",
              maxWidth: "100%",
              padding: "2px 9px",
              borderRadius: 999,
              background: catMeta.pastelBg,
              color: catMeta.badgeText,
              fontSize: 10.5,
              fontWeight: 800,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {catMeta.label}
          </span>
        )}

        <Link
          href={`/products/${product.id}`}
          style={{
            fontSize: 14,
            fontWeight: 700,
            lineHeight: 1.38,
            color: "var(--cocoa)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: 38,
          }}
        >
          {product.name}
        </Link>

        <div className="product-footer">
          <div className="font-price" style={{ minWidth: 0 }}>
            <div style={{ fontSize: 15.5, fontWeight: 800, color: "var(--cocoa)", lineHeight: 1.15 }}>
              {formatMnt(pricing.currentPrice)}
            </div>
            {pricing.originalPrice !== null && (
              <div
                style={{
                  fontSize: 11.5,
                  color: "var(--cocoa-soft)",
                  textDecoration: "line-through",
                  marginTop: 2,
                }}
              >
                {formatMnt(pricing.originalPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock || pricing.currentPrice === null}
            onClick={() => addToCart(product, 1, defaultVariant)}
            className="card-add-btn"
          >
            <ShoppingBag size={13} /> {product.inStock ? "Сагслах" : "Дууссан"}
          </button>
        </div>
      </div>
    </article>
  );
}
