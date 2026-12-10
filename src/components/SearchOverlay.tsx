"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { formatMnt, getAllProducts, getEffectivePricing } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const QUICK_TAGS = ["чихмэл", "таавчиг", "аяга", "цүнх", "дэвтэр", "дэр", "маск", "party"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return getAllProducts()
      .filter((p) =>
        `${p.name} ${p.categoryName} ${p.parentCategoryName} ${p.description}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6);
  }, [query]);

  if (!searchOpen) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <>
      <div className="overlay-backdrop" onClick={() => setSearchOpen(false)} />
      <div
        role="dialog"
        aria-label="XIMIVOGUE Хайлт"
        style={{
          position: "fixed",
          top: 18,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(820px, calc(100vw - 24px))",
          zIndex: 96,
          background: "rgba(255, 252, 247, 0.99)",
          borderRadius: 30,
          border: "2px solid #FFFFFF",
          boxShadow: "0 24px 64px rgba(85, 70, 78, 0.22)",
          padding: 22,
        }}
      >
        <form
          onSubmit={submit}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "#FFFFFF",
            border: "2px solid var(--strawberry)",
            borderRadius: 999,
            padding: "6px 8px 6px 16px",
          }}
        >
          <Search size={18} color="var(--berry)" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Чихмэл, таавчиг, аяга, дэвтэр, цүнх хайх..."
            style={{
              flex: 1,
              minWidth: 0,
              background: "transparent",
              border: "none",
              fontSize: 15,
              outline: "none",
            }}
          />
          <button
            type="button"
            className="capsule-icon-btn"
            style={{ width: 34, height: 34 }}
            onClick={() => setSearchOpen(false)}
            aria-label="Хаах"
          >
            <X size={17} />
          </button>
        </form>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 14 }}>
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className="pastel-pill"
              style={{ padding: "6px 13px", fontSize: 12 }}
              onClick={() => {
                setSearchOpen(false);
                router.push(`/products?q=${encodeURIComponent(tag)}`);
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {matches.length > 0 && (
          <div style={{ display: "grid", gap: 8, marginTop: 16 }}>
            {matches.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                onClick={() => setSearchOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "8px 12px",
                  borderRadius: 16,
                  background: "#FFFFFF",
                  border: "1px solid var(--line-soft)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                  {p.thumbnail && (
                    <Image
                      src={p.thumbnail}
                      alt={p.name}
                      width={46}
                      height={46}
                      style={{ width: 46, height: 46, objectFit: "cover", borderRadius: 12, flexShrink: 0 }}
                    />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13.5,
                        fontWeight: 700,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)" }}>
                      {p.categoryName}
                    </div>
                  </div>
                </div>
                <strong className="font-price" style={{ fontSize: 13.5, color: "var(--berry)", flexShrink: 0 }}>
                  {formatMnt(getEffectivePricing(p).currentPrice)}
                </strong>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
