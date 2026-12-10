"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ClipboardList,
  Heart,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  XIMI_CATEGORIES,
  catalog,
  getGroupCount,
  getGroupPreviewImage,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const MAIN_LINKS = [
  { href: "/", label: "НҮҮР" },
  { href: "/products", label: "БҮХ БҮТЭЭГДЭХҮҮН" },
  { href: "/products?sort=newest", label: "ШИНЭ БҮТЭЭГДЭХҮҮН" },
  { href: "/products?sale=1", label: "ХЯМДРАЛ", highlight: true },
  { href: "/products?sort=trending", label: "ОНЦЛОХ" },
  { href: "/articles", label: "НИЙТЛЭЛ" },
  { href: "/about", label: "БИДНИЙ ТУХАЙ" },
];

export function FloatingBubbleNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, orders, setCartOpen, setSearchOpen } = useStore();
  const [open, setOpen] = useState(false);

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const megaCategories = XIMI_CATEGORIES.filter((c) => c.inMegaMenu);
  const featuredFour = megaCategories.slice(0, 4);
  const restCategories = megaCategories.slice(4);

  return (
    <>
      {open && (
        <div
          className="universe-backdrop"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="floating-nav-anchor">
        {/* SIGNATURE FLOATING GLOSSY BUBBLE CAPSULE */}
        <header className={`floating-capsule ${open ? "open" : ""}`} aria-label="XIMIVOGUE цэс">
          <Link
            href="/"
            className="capsule-brand"
            onClick={() => setOpen(false)}
          >
            <Heart
              size={16}
              color="var(--berry)"
              fill="var(--strawberry)"
              style={{ flexShrink: 0 }}
            />
            <span>
              XIMI<span className="capsule-brand-suffix">VOGUE</span>
            </span>
          </Link>

          <button
            type="button"
            className="capsule-explore-btn"
            aria-expanded={open}
            aria-controls="ximi-universe-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "ХААХ" : "EXPLORE"}</span>
            {open ? (
              <X size={15} />
            ) : (
              <span
                aria-hidden="true"
                style={{ display: "inline-flex", flexDirection: "column", gap: 3.5 }}
              >
                <span style={{ width: 14, height: 2, borderRadius: 2, background: "currentColor", display: "block" }} />
                <span style={{ width: 10, height: 2, borderRadius: 2, background: "currentColor", display: "block" }} />
              </span>
            )}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button
              type="button"
              className="capsule-icon-btn"
              aria-label="Хайлт"
              onClick={() => {
                setOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search size={16} />
            </button>

            <Link
              href="/orders"
              className="capsule-icon-btn capsule-hide-sm"
              aria-label="Миний захиалга"
              onClick={() => setOpen(false)}
            >
              <ClipboardList size={16} />
              {orders.length > 0 && <span className="capsule-badge">{orders.length}</span>}
            </Link>

            <Link
              href="/wishlist"
              className="capsule-icon-btn capsule-hide-sm"
              aria-label="Хадгалсан"
              onClick={() => setOpen(false)}
            >
              <Heart size={16} />
              {wishlist.length > 0 && <span className="capsule-badge">{wishlist.length}</span>}
            </Link>

            <button
              type="button"
              className="capsule-icon-btn"
              aria-label="Сагс"
              onClick={() => {
                setOpen(false);
                setCartOpen(true);
              }}
            >
              <ShoppingBag size={16} />
              {cartCount > 0 && <span className="capsule-badge">{cartCount}</span>}
            </button>
          </div>
        </header>

        {/* EXPANDED FLOATING PASTEL UNIVERSE PANEL */}
        {open && (
          <nav
            id="ximi-universe-menu"
            role="dialog"
            aria-label="XIMIVOGUE бүрэн цэс"
            className="universe-panel"
          >
            {/* Header Row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Sparkles size={16} color="var(--berry)" />
                <span
                  className="font-playful"
                  style={{ fontSize: 15, letterSpacing: "0.08em", color: "var(--berry)" }}
                >
                  A LITTLE WORLD OF CUTE · {catalog.products.length} БАРАА
                </span>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Цэс хаах"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  border: "1.5px solid var(--line-strong)",
                  background: "#FFFFFF",
                  display: "grid",
                  placeItems: "center",
                  color: "var(--cocoa)",
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* 7 Main Links Row */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 18 }}>
              {MAIN_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: "0.04em",
                    background: item.highlight
                      ? "linear-gradient(135deg, #FF7DA8, #D94F80)"
                      : "#FFFFFF",
                    color: item.highlight ? "#FFFFFF" : "var(--cocoa)",
                    border: item.highlight ? "none" : "1.5px solid var(--line-strong)",
                    boxShadow: "0 4px 10px rgba(85, 70, 78, 0.05)",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* 4 Featured Large Pastel Tiles (Matches Concept Art: Pink, Lavender, Butter, Mint) */}
            <div className="universe-hero-tiles">
              {featuredFour.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?group=${cat.slug}`}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 14,
                    padding: "14px 16px",
                    borderRadius: 22,
                    background: cat.pastelBg,
                    border: `1.5px solid ${cat.pastelBorder}`,
                    transition: "transform 0.2s ease",
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: cat.badgeText,
                      }}
                    >
                      {cat.enLabel}
                    </div>
                    <div
                      className="font-playful"
                      style={{ fontSize: 18, color: "var(--cocoa)", marginTop: 2 }}
                    >
                      {cat.label}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--cocoa-soft)", marginTop: 2 }}>
                      {getGroupCount(cat.slug)} бүтээгдэхүүн →
                    </div>
                  </div>
                  <div
                    style={{
                      position: "relative",
                      width: 64,
                      height: 64,
                      borderRadius: 16,
                      overflow: "hidden",
                      border: "2px solid #FFFFFF",
                      background: "#FFFFFF",
                      flexShrink: 0,
                      boxShadow: "0 6px 14px rgba(85,70,78,0.08)",
                    }}
                  >
                    <Image
                      src={getGroupPreviewImage(cat.slug)}
                      alt={cat.label}
                      fill
                      sizes="64px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </Link>
              ))}
            </div>

            {/* Remaining 8 Category Preview Cards */}
            <div className="universe-cat-grid">
              {restCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?group=${cat.slug}`}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "9px 10px",
                    borderRadius: 16,
                    background: cat.pastelBg,
                    border: `1px solid ${cat.pastelBorder}`,
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      overflow: "hidden",
                      border: "1.5px solid #FFFFFF",
                      background: "#FFFFFF",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={getGroupPreviewImage(cat.slug)}
                      alt={cat.label}
                      fill
                      sizes="40px"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 12.5,
                        fontWeight: 800,
                        color: "var(--cocoa)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {cat.label}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--cocoa-soft)" }}>
                      {getGroupCount(cat.slug)} бараа
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Quick Mobile Account/Delivery Footer inside Panel */}
            <div
              style={{
                marginTop: 16,
                paddingTop: 14,
                borderTop: "1.5px dashed var(--line-strong)",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
                fontSize: 12.5,
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, fontWeight: 700, color: "var(--cocoa-soft)" }}>
                <Link href="/wishlist" onClick={() => setOpen(false)}>
                  Хадгалсан ({wishlist.length})
                </Link>
                <Link href="/orders" onClick={() => setOpen(false)}>
                  Миний захиалга ({orders.length})
                </Link>
                <Link href="/delivery" onClick={() => setOpen(false)}>
                  Хүргэлт (7,700₮)
                </Link>
              </div>
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontWeight: 800,
                  color: "var(--berry)",
                }}
              >
                Бүх 14 ангилал үзэх <ArrowRight size={14} />
              </Link>
            </div>
          </nav>
        )}
      </div>
    </>
  );
}
