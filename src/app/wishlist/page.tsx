"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { getAllProducts } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = getAllProducts().filter((p) => wishlist.includes(p.id));

  if (saved.length === 0) {
    return (
      <div className="container" style={{ padding: "120px 24px 84px", textAlign: "center" }}>
        <Heart size={38} color="var(--berry)" style={{ margin: "0 auto 12px" }} />
        <h1 className="font-playful" style={{ fontSize: 34, margin: "0 0 12px" }}>
          Хадгалсан бүтээгдэхүүн алга
        </h1>
        <p style={{ color: "var(--cocoa-soft)", marginBottom: 24 }}>
          Таалагдсан хөөрхөн бараагаа зүрхэн дээр дарж энд хадгалаарай!
        </p>
        <Link href="/products" className="btn-jelly btn-jelly-pink">
          Бүх бараа үзэх
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: 102, paddingBottom: 72 }}>
      <span className="pill-badge" style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 8 }}>
        SAVED FAVORITES
      </span>
      <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "0 0 24px" }}>
        Хадгалсан бараа ({saved.length})
      </h1>
      <div className="product-grid">
        {saved.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
