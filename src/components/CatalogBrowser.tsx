"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import {
  XIMI_CATEGORIES,
  catalog,
  getAllProducts,
  getEffectivePricing,
  getGroupCount,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const PAGE_SIZE = 24;

export function CatalogBrowser() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [group, setGroup] = useState<string>(searchParams.get("group") || "");
  const [saleOnly, setSaleOnly] = useState<boolean>(searchParams.get("sale") === "1");
  const [inStockOnly, setInStockOnly] = useState<boolean>(searchParams.get("instock") === "1");
  const [sort, setSort] = useState<string>(searchParams.get("sort") || "newest");
  const [query, setQuery] = useState<string>(searchParams.get("q") || "");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const searchKey = searchParams.toString();
  const [prevKey, setPrevKey] = useState(searchKey);
  if (prevKey !== searchKey) {
    setPrevKey(searchKey);
    setGroup(searchParams.get("group") || "");
    setSaleOnly(searchParams.get("sale") === "1");
    setInStockOnly(searchParams.get("instock") === "1");
    setSort(searchParams.get("sort") || "newest");
    setQuery(searchParams.get("q") || "");
    setVisibleCount(PAGE_SIZE);
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = getAllProducts().filter((p) => {
      if (group && p.groupSlug !== group) return false;
      if (saleOnly && !getEffectivePricing(p).isOnSale) return false;
      if (inStockOnly && !p.inStock) return false;
      if (q) {
        const hay = `${p.name} ${p.categoryName} ${p.parentCategoryName} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const pa = getEffectivePricing(a).currentPrice ?? Number.MAX_SAFE_INTEGER;
      const pb = getEffectivePricing(b).currentPrice ?? Number.MAX_SAFE_INTEGER;
      if (sort === "price_asc") return pa - pb;
      if (sort === "price_desc") return pb - pa;
      if (sort === "trending") {
        const ta = Number(a.isBestseller) * 2 + Number(a.featured);
        const tb = Number(b.isBestseller) * 2 + Number(b.featured);
        if (tb !== ta) return tb - ta;
      }
      return Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0");
    });
  }, [group, saleOnly, inStockOnly, sort, query]);

  const activeMeta = XIMI_CATEGORIES.find((c) => c.slug === group);
  const heading = saleOnly
    ? "Хямдралтай бүтээгдэхүүн"
    : activeMeta
      ? activeMeta.label
      : query
        ? `Хайлт: “${query}”`
        : "Бүх бүтээгдэхүүн";

  const clearAll = () => {
    setGroup("");
    setSaleOnly(false);
    setInStockOnly(false);
    setQuery("");
    setSort("newest");
    setVisibleCount(PAGE_SIZE);
    router.replace("/products", { scroll: false });
  };

  const hasFilters = Boolean(group || saleOnly || inStockOnly || query);

  return (
    <div className="container" style={{ paddingTop: 102, paddingBottom: 72 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 16,
          paddingBottom: 20,
          borderBottom: "1.5px dashed var(--line-strong)",
          marginBottom: 20,
        }}
      >
        <div>
          <span className="pill-badge" style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 8 }}>
            XIMIVOGUE CATALOG · {filtered.length} БАРАА
          </span>
          <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4.2vw, 46px)", margin: 0 }}>
            {heading}
          </h1>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, width: "100%", maxWidth: 520 }}>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Чихмэл, таавчиг, аяга, дэвтэр хайх..."
            className="cute-input"
            style={{ flex: "1 1 200px" }}
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Эрэмбэлэх"
            className="cute-input"
            style={{ width: "auto", minWidth: 168 }}
          >
            <option value="newest">Шинэ нь эхэндээ</option>
            <option value="trending">Онцлох &amp; эрэлттэй</option>
            <option value="price_asc">Үнэ: Бага → Их</option>
            <option value="price_desc">Үнэ: Их → Бага</option>
          </select>
        </div>
      </div>

      {/* All 14 Category Pastel Pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        <button
          type="button"
          onClick={() => {
            setGroup("");
            setVisibleCount(PAGE_SIZE);
          }}
          className={`pastel-pill ${!group ? "active" : ""}`}
        >
          Бүгд ({catalog.products.length})
        </button>
        {XIMI_CATEGORIES.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => {
              setGroup(c.slug);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`pastel-pill ${group === c.slug ? "active" : ""}`}
          >
            {c.label} ({getGroupCount(c.slug)})
          </button>
        ))}
      </div>

      {/* Sale / In-Stock Toggles */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 14,
          padding: "12px 16px",
          borderRadius: 18,
          background: "#FFFFFF",
          border: "1.5px solid var(--line-soft)",
          marginBottom: 24,
        }}
      >
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13.5, fontWeight: 700, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={saleOnly}
            onChange={(e) => {
              setSaleOnly(e.target.checked);
              setVisibleCount(PAGE_SIZE);
            }}
          />
          Зөвхөн хямдралтай
        </label>
        <label style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13.5, fontWeight: 700, cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setVisibleCount(PAGE_SIZE);
            }}
          />
          Бэлэн байгаа
        </label>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            style={{
              marginLeft: "auto",
              border: "none",
              background: "#FFE2EC",
              color: "var(--berry-dark)",
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            Цэвэрлэх <X size={13} />
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "64px 20px",
            borderRadius: 28,
            background: "#FFFFFF",
            border: "1.5px solid var(--line-soft)",
          }}
        >
          <p style={{ fontSize: 16, color: "var(--cocoa-soft)", marginBottom: 16 }}>
            Хайлтад тохирох бүтээгдэхүүн олдсонгүй.
          </p>
          <button type="button" onClick={clearAll} className="btn-jelly btn-jelly-pink">
            Бүх бүтээгдэхүүн харах
          </button>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {filtered.slice(0, visibleCount).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {visibleCount < filtered.length && (
            <div style={{ textAlign: "center", marginTop: 34 }}>
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="btn-jelly btn-jelly-cream"
              >
                Цааш үзэх ({filtered.length - visibleCount} бараа үлдсэн)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
