import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Heart, Play, Sparkles } from "lucide-react";
import {
  XIMI_CATEGORIES,
  catalog,
  formatMnt,
  getEffectivePricing,
  getEverydayEssentials,
  getGroupCount,
  getGroupPreviewImage,
  getNewArrivals,
  getProductsByGroup,
  getSaleProducts,
  getTrendingProducts,
} from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { ProductCard } from "@/components/ProductCard";

const CATEGORY_SPANS = [
  "cat-span-4",
  "cat-span-4",
  "cat-span-4",
  "cat-span-3",
  "cat-span-3",
  "cat-span-3",
  "cat-span-3",
  "cat-span-3",
  "cat-span-3",
  "cat-span-3",
  "cat-span-3",
  "cat-span-3",
];

export default function HomePage() {
  const trending = getTrendingProducts(8);
  const plushies = getProductsByGroup("toys-plush")
    .filter((p) => Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, 4);
  const everyday = getEverydayEssentials(6);
  const beauty = getProductsByGroup("beauty")
    .filter((p) => Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, 4);
  const stationery = getProductsByGroup("stationery")
    .filter((p) => Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, 4);
  const homeLiving = getProductsByGroup("home-living")
    .filter((p) => Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, 4);
  const saleProducts = getSaleProducts(8);
  const newArrivals = getNewArrivals(
    8,
    trending.map((p) => p.id)
  );
  const featuredArticles = catalog.articles.filter((a) => Boolean(a.image)).slice(0, 4);

  const socialItems = [
    ...catalog.banners.slice(0, 3).map((b, i) => ({
      image: b.image,
      title: b.title || "XIMIVOGUE Mongolia",
      href: i % 2 === 0 ? STORE_CONFIG.social.instagram : STORE_CONFIG.social.facebook,
      platform: i % 2 === 0 ? "Instagram" : "Facebook",
    })),
    ...plushies.slice(0, 3).map((p, i) => ({
      image: p.thumbnail,
      title: p.name,
      href: i % 2 === 0 ? STORE_CONFIG.social.facebook : STORE_CONFIG.social.instagram,
      platform: i % 2 === 0 ? "Facebook" : "Instagram",
    })),
  ].slice(0, 6);

  return (
    <div>
      {/* 04. HERO SECTION — A CUTE LITTLE UNIVERSE */}
      <section className="ximi-hero">
        <div className="container">
          <div className="ximi-hero-stage">
            {/* Desktop Full-Bleed 3D Pastel Artwork */}
            <div
              className="ximi-hero-desktop-img-wrap"
              style={{ position: "absolute", inset: 0 }}
            >
              <Image
                src="/images/hero-ximivogue.webp"
                alt="XIMIVOGUE Cute Little Universe"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="ximi-hero-img"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(96deg, rgba(255,249,238,0.92) 0%, rgba(255,249,238,0.68) 38%, rgba(255,249,238,0.04) 60%, rgba(255,249,238,0) 100%)",
                }}
              />
            </div>

            {/* Mobile Clean Top Artwork (Zero text covering bunny/bear/bags!) */}
            <div className="ximi-hero-mobile-img-wrap">
              <Image
                src="/images/hero-ximivogue.webp"
                alt="XIMIVOGUE Cute Little Universe"
                fill
                priority
                fetchPriority="high"
                sizes="100vw"
                style={{ objectFit: "cover", objectPosition: "75% 50%" }}
              />
            </div>

            <div className="ximi-hero-content">
              <span
                className="pill-badge"
                style={{
                  background: "rgba(255, 255, 255, 0.92)",
                  border: "1.5px solid var(--strawberry)",
                  color: "var(--berry)",
                  marginBottom: 16,
                  boxShadow: "0 6px 16px rgba(217, 79, 128, 0.1)",
                }}
              >
                <Sparkles size={13} /> XIMIVOGUE MONGOLIA · {catalog.products.length} БАРАА
              </span>

              <h1
                className="font-playful"
                style={{
                  fontSize: "clamp(34px, 5vw, 60px)",
                  lineHeight: 1.03,
                  margin: 0,
                  color: "var(--cocoa)",
                }}
              >
                A LITTLE WORLD
                <br />
                OF HAPPY THINGS.
              </h1>

              <p
                style={{
                  margin: "16px 0 26px",
                  fontSize: "clamp(15px, 1.35vw, 17.5px)",
                  fontWeight: 600,
                  color: "var(--cocoa-soft)",
                  lineHeight: 1.6,
                }}
              >
                Өдөр тутмын жижигхэн баяр баясгалан эндээс эхэлнэ.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Link href="#cute-categories" className="btn-jelly btn-jelly-pink">
                  ХАЙРТАЙ БҮТЭЭГДЭХҮҮНЭЭ ОЛОХ <ArrowRight size={15} />
                </Link>
                <Link href="/products" className="btn-jelly btn-jelly-cream">
                  БҮХ БАРАА ҮЗЭХ
                </Link>
              </div>

              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 18px",
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "var(--cocoa-soft)",
                }}
              >
                <span>• Содон Бөмбөгөр &amp; Tara Center 1F</span>
                <span>• Хот дотор 7,700₮ (2–3 өдөр)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A. CUTE CATEGORY WORLD — Colorful Asymmetric Pastel Bento */}
      <section id="cute-categories" className="container" style={{ paddingTop: 64 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span
              className="pill-badge"
              style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 8 }}
            >
              CUTE CATEGORY WORLD · 14 АНГИЛАЛ
            </span>
            <h2
              className="font-playful"
              style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
            >
              Өнгөлөг ангиллуудаас сонгоорой
            </h2>
          </div>
          <Link
            href="/products"
            className="btn-jelly btn-jelly-cream"
            style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
          >
            Бүх {catalog.products.length} бараа <ArrowRight size={14} />
          </Link>
        </div>

        <div className="cute-bento">
          {XIMI_CATEGORIES.slice(0, 12).map((cat, idx) => (
            <Link
              key={cat.slug}
              href={`/products?group=${cat.slug}`}
              className={`cute-cat-card ${CATEGORY_SPANS[idx] || "cat-span-3"}`}
              style={{ background: cat.pastelBg, borderColor: "#FFFFFF" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: cat.badgeText,
                    background: "rgba(255,255,255,0.8)",
                    padding: "4px 10px",
                    borderRadius: 999,
                  }}
                >
                  {getGroupCount(cat.slug)} бараа
                </span>
                <ArrowUpRight size={16} color={cat.badgeText} />
              </div>

              <div
                style={{
                  position: "relative",
                  aspectRatio: idx < 3 ? "16 / 10" : "4 / 3",
                  borderRadius: 18,
                  overflow: "hidden",
                  border: "2px solid #FFFFFF",
                  background: "#FFFFFF",
                }}
              >
                <Image
                  src={getGroupPreviewImage(cat.slug)}
                  alt={cat.label}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div>
                <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em", color: cat.badgeText }}>
                  {cat.enLabel}
                </div>
                <h3
                  className="font-playful"
                  style={{ fontSize: idx < 3 ? 21 : 17, margin: "2px 0 0", color: "var(--cocoa)" }}
                >
                  {cat.label}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* B. TRENDING NOW — "EVERYONE'S LOVING THESE!" */}
      <section className="container" style={{ paddingTop: 72 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span
              className="pill-badge"
              style={{ background: "#EFE6FF", color: "#6C45A8", marginBottom: 8 }}
            >
              <Heart size={12} fill="currentColor" /> TRENDING NOW
            </span>
            <h2
              className="font-playful"
              style={{ fontSize: "clamp(28px, 3.8vw, 44px)", margin: 0, lineHeight: 1.06 }}
            >
              EVERYONE&apos;S LOVING THESE!
            </h2>
          </div>
          <Link
            href="/products?sort=trending"
            className="btn-jelly btn-jelly-lavender"
            style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
          >
            Онцлох бүгд <ArrowRight size={14} />
          </Link>
        </div>

        <div className="product-grid">
          {trending.map((p, idx) => (
            <ProductCard key={p.id} product={p} priority={idx < 4} />
          ))}
        </div>
      </section>

      {/* C. PLUSHIE PARADISE — Puffy Baby-Pink Cloud Island */}
      {plushies.length > 0 && (
        <section className="container" style={{ paddingTop: 74 }}>
          <div
            style={{
              borderRadius: 34,
              padding: "clamp(22px, 4vw, 42px)",
              background: "linear-gradient(135deg, #FFE4EE 0%, #FFF3F7 55%, #F4EAFF 100%)",
              border: "2px solid #FFFFFF",
              boxShadow: "0 18px 46px rgba(217, 79, 128, 0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 14,
                marginBottom: 24,
              }}
            >
              <div>
                <span
                  className="pill-badge"
                  style={{ background: "#FFFFFF", color: "var(--berry)", marginBottom: 8 }}
                >
                  PLUSHIE PARADISE · {getGroupCount("toys-plush")} БҮТЭЭГДЭХҮҮН
                </span>
                <h2
                  className="font-playful"
                  style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
                >
                  Зөөлөн чихмэл &amp; тоглоомын диваажин
                </h2>
              </div>
              <Link
                href="/products?group=toys-plush"
                className="btn-jelly btn-jelly-pink"
                style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
              >
                Бүх чихмэл үзэх <ArrowRight size={14} />
              </Link>
            </div>

            <div className="product-grid">
              {plushies.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* D. EVERYDAY CUTE ESSENTIALS — Editorial Lifestyle Mosaic (Mint + Baby Blue) */}
      {everyday.length > 0 && (
        <section className="container" style={{ paddingTop: 74 }}>
          <div
            style={{
              borderRadius: 34,
              padding: "clamp(22px, 4vw, 40px)",
              background: "linear-gradient(135deg, #E3F7EC 0%, #F4FBFF 55%, #E3F2FF 100%)",
              border: "2px solid #FFFFFF",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 14,
                marginBottom: 24,
              }}
            >
              <div>
                <span
                  className="pill-badge"
                  style={{ background: "#FFFFFF", color: "#286694", marginBottom: 8 }}
                >
                  EVERYDAY CUTE ESSENTIALS
                </span>
                <h2
                  className="font-playful"
                  style={{ fontSize: "clamp(28px, 3.4vw, 40px)", margin: 0, lineHeight: 1.08 }}
                >
                  Өдөр бүрийг тав тухтай болгох хөөрхөн хэрэгслүүд
                </h2>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                <Link href="/products?group=slippers" className="pastel-pill" style={{ padding: "7px 13px", fontSize: 12 }}>
                  Таавчиг
                </Link>
                <Link href="/products?group=wallets" className="pastel-pill" style={{ padding: "7px 13px", fontSize: 12 }}>
                  Түрүүвч
                </Link>
                <Link href="/products?group=neck-pillows" className="pastel-pill" style={{ padding: "7px 13px", fontSize: 12 }}>
                  Хүзүүний дэр
                </Link>
                <Link href="/products?group=eye-masks" className="pastel-pill" style={{ padding: "7px 13px", fontSize: 12 }}>
                  Нүдний хаалт
                </Link>
              </div>
            </div>

            <div className="essentials-mosaic">
              {everyday.map((p) => {
                const pricing = getEffectivePricing(p);
                const meta = XIMI_CATEGORIES.find((c) => c.slug === p.groupSlug);
                return (
                  <Link
                    key={p.id}
                    href={`/products/${p.id}`}
                    style={{
                      background: "#FFFFFF",
                      borderRadius: 22,
                      padding: 12,
                      border: "1.5px solid rgba(255,255,255,0.95)",
                      boxShadow: "var(--shadow-card)",
                      display: "grid",
                      gridTemplateColumns: "92px minmax(0, 1fr)",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: 92,
                        height: 92,
                        borderRadius: 16,
                        overflow: "hidden",
                        background: meta?.pastelBg || "#FFF9EE",
                      }}
                    >
                      <Image src={p.thumbnail} alt={p.name} fill sizes="92px" style={{ objectFit: "cover" }} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 800,
                          color: meta?.badgeText || "var(--berry)",
                        }}
                      >
                        {meta?.label || p.categoryName}
                      </span>
                      <div
                        style={{
                          fontSize: 13.5,
                          fontWeight: 700,
                          margin: "3px 0 6px",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {p.name}
                      </div>
                      <strong className="font-price" style={{ fontSize: 14.5, color: "var(--berry)" }}>
                        {formatMnt(pricing.currentPrice)}
                      </strong>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* E. BEAUTY & SELF-CARE (Lavender Milk) */}
      {beauty.length > 0 && (
        <section className="container" style={{ paddingTop: 74 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 14,
              marginBottom: 24,
            }}
          >
            <div>
              <span
                className="pill-badge"
                style={{ background: "#EFE6FF", color: "#6C45A8", marginBottom: 8 }}
              >
                BEAUTY &amp; SELF-CARE · {getGroupCount("beauty")} БАРАА
              </span>
              <h2
                className="font-playful"
                style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
              >
                Гоо сайхан ба өөрийгөө хайрлах цаг
              </h2>
            </div>
            <Link
              href="/products?group=beauty"
              className="btn-jelly btn-jelly-lavender"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
            >
              Гоо сайхан үзэх <ArrowRight size={14} />
            </Link>
          </div>
          <div className="product-grid">
            {beauty.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* F. STATIONERY WONDERLAND (Butter Yellow Boutique!) */}
      {stationery.length > 0 && (
        <section className="container" style={{ paddingTop: 74 }}>
          <div
            style={{
              borderRadius: 34,
              padding: "clamp(22px, 4vw, 40px)",
              background: "linear-gradient(135deg, #FFF3CC 0%, #FFF9E6 58%, #FFEBF2 100%)",
              border: "2px solid #FFFFFF",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 14,
                marginBottom: 24,
              }}
            >
              <div>
                <span
                  className="pill-badge"
                  style={{ background: "#FFFFFF", color: "#8F650E", marginBottom: 8 }}
                >
                  STATIONERY WONDERLAND · {getGroupCount("stationery")} БАРАА
                </span>
                <h2
                  className="font-playful"
                  style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
                >
                  Дэвтэр, үзэг &amp; хөөрхөн цүнхний булан
                </h2>
              </div>
              <Link
                href="/products?group=stationery"
                className="btn-jelly btn-jelly-cream"
                style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
              >
                Бичиг хэрэг үзэх <ArrowRight size={14} />
              </Link>
            </div>
            <div className="product-grid">
              {stationery.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* G. HOME SWEET HOME (Mint Cream) */}
      {homeLiving.length > 0 && (
        <section className="container" style={{ paddingTop: 74 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 14,
              marginBottom: 24,
            }}
          >
            <div>
              <span
                className="pill-badge"
                style={{ background: "#DFF7E8", color: "#2A724B", marginBottom: 8 }}
              >
                HOME SWEET HOME · {getGroupCount("home-living")} БАРАА
              </span>
              <h2
                className="font-playful"
                style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
              >
                Дулаахан гэр ахуй &amp; аяга сав
              </h2>
            </div>
            <Link
              href="/products?group=home-living"
              className="btn-jelly btn-jelly-cream"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
            >
              Гэр ахуй үзэх <ArrowRight size={14} />
            </Link>
          </div>
          <div className="product-grid">
            {homeLiving.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* H. SPECIAL OFFERS — "TOO CUTE TO MISS!" (Real Discounts ONLY) */}
      {saleProducts.length > 0 && (
        <section className="container" style={{ paddingTop: 74 }}>
          <div
            style={{
              borderRadius: 34,
              padding: "clamp(24px, 4.5vw, 44px)",
              background:
                "linear-gradient(135deg, #FFD8E5 0%, #FFEAEF 50%, #FFF2D1 100%)",
              border: "2px solid #FFFFFF",
              boxShadow: "0 18px 44px rgba(217, 79, 128, 0.14)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: 14,
                marginBottom: 24,
              }}
            >
              <div>
                <span
                  className="pill-badge"
                  style={{ background: "var(--berry)", color: "#FFFFFF", marginBottom: 8 }}
                >
                  SPECIAL OFFERS · БОДИТ ХЯМДРАЛ
                </span>
                <h2
                  className="font-playful"
                  style={{ fontSize: "clamp(28px, 4vw, 46px)", margin: 0, lineHeight: 1.06 }}
                >
                  TOO CUTE TO MISS!
                </h2>
              </div>
              <Link
                href="/products?sale=1"
                className="btn-jelly btn-jelly-pink"
                style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
              >
                Бүх хямдрал үзэх <ArrowRight size={14} />
              </Link>
            </div>
            <div className="product-grid">
              {saleProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* I. NEW ARRIVALS — By Actual Creation Date */}
      <section className="container" style={{ paddingTop: 74 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span
              className="pill-badge"
              style={{ background: "#E0F2FF", color: "#286694", marginBottom: 8 }}
            >
              FRESH ARRIVALS
            </span>
            <h2
              className="font-playful"
              style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
            >
              Шинээр нэмэгдсэн бүтээгдэхүүнүүд
            </h2>
          </div>
          <Link
            href="/products?sort=newest"
            className="btn-jelly btn-jelly-cream"
            style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
          >
            Шинэ бүгд <ArrowRight size={14} />
          </Link>
        </div>
        <div className="product-grid">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* J. VIDEO & ARTICLES — Verified Official Articles from ximivogue.mn + Official YouTube */}
      <section className="container" style={{ paddingTop: 74 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span
              className="pill-badge"
              style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 8 }}
            >
              <BookOpen size={12} /> VIDEO &amp; ARTICLES · {catalog.articles.length} НИЙТЛЭЛ
            </span>
            <h2
              className="font-playful"
              style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
            >
              Хэрэгтэй зөвлөгөө &amp; бичлэгүүд
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Link href="/articles" className="btn-jelly btn-jelly-cream" style={{ minHeight: 40, padding: "0 16px", fontSize: 12 }}>
              Бүх нийтлэл ({catalog.articles.length})
            </Link>
            <a
              href={STORE_CONFIG.social.youtube}
              target="_blank"
              rel="noreferrer"
              className="btn-jelly btn-jelly-pink"
              style={{ minHeight: 40, padding: "0 16px", fontSize: 12 }}
            >
              <Play size={13} fill="currentColor" /> YouTube
            </a>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: 18,
          }}
        >
          {featuredArticles.map((art) => (
            <Link
              key={art.id}
              href={`/articles#article-${art.id}`}
              style={{
                background: "#FFFFFF",
                borderRadius: 24,
                overflow: "hidden",
                border: "1.5px solid var(--line-soft)",
                boxShadow: "var(--shadow-card)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ position: "relative", aspectRatio: "16 / 10", background: "#FFF2F6" }}>
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: 16, display: "grid", gap: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--berry)" }}>
                  {art.createdAt ? new Date(art.createdAt).toLocaleDateString("mn-MN") : "XIMIVOGUE"}
                </div>
                <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 800, lineHeight: 1.38 }}>
                  {art.title}
                </h3>
                {art.summary && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: 13,
                      color: "var(--cocoa-soft)",
                      lineHeight: 1.55,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {art.summary}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* K. SOCIAL MEDIA GALLERY — Official Banners & Brand Highlights */}
      <section className="container" style={{ paddingTop: 74 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div>
            <span
              className="pill-badge"
              style={{ background: "#EFE6FF", color: "#6C45A8", marginBottom: 8 }}
            >
              @XIMIVOGUE.MONGOLIA
            </span>
            <h2
              className="font-playful"
              style={{ fontSize: "clamp(28px, 3.6vw, 42px)", margin: 0, lineHeight: 1.08 }}
            >
              Хөөрхөн ертөнцөөс хуваалцъя
            </h2>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <a
              href={STORE_CONFIG.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn-jelly btn-jelly-cream"
              style={{ minHeight: 40, padding: "0 16px", fontSize: 12 }}
            >
              Instagram <ArrowUpRight size={13} />
            </a>
            <a
              href={STORE_CONFIG.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn-jelly btn-jelly-cream"
              style={{ minHeight: 40, padding: "0 16px", fontSize: 12 }}
            >
              Facebook <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))",
            gap: 14,
          }}
        >
          {socialItems.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              style={{
                position: "relative",
                aspectRatio: "1 / 1",
                borderRadius: 22,
                overflow: "hidden",
                border: "2px solid #FFFFFF",
                boxShadow: "var(--shadow-card)",
                background: "#FFEBF2",
              }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, 18vw"
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 58%, rgba(85,70,78,0.72) 100%)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  padding: 12,
                  color: "#FFFFFF",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <span>{item.platform}</span>
                <ArrowUpRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
