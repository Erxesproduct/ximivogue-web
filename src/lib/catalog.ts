import rawCatalog from "@/data/catalog.json";
import type { Catalog, Product, XimiGroupSlug } from "./types";

export const catalog = rawCatalog as unknown as Catalog;

export interface XimiCategoryMeta {
  slug: XimiGroupSlug;
  label: string;
  enLabel: string;
  pastelBg: string;
  pastelBorder: string;
  badgeText: string;
  inMegaMenu: boolean;
}

export const XIMI_CATEGORIES: XimiCategoryMeta[] = [
  {
    slug: "toys-plush",
    label: "Тоглоом & чихмэл",
    enLabel: "TOYS & PLUSH",
    pastelBg: "#FFE2EC",
    pastelBorder: "#FFB7CD",
    badgeText: "#B93764",
    inMegaMenu: true,
  },
  {
    slug: "beauty",
    label: "Гоо сайхан",
    enLabel: "BEAUTY",
    pastelBg: "#EFE6FF",
    pastelBorder: "#DCCFFF",
    badgeText: "#6C45A8",
    inMegaMenu: true,
  },
  {
    slug: "stationery",
    label: "Бичиг хэрэг",
    enLabel: "STATIONERY",
    pastelBg: "#FFF3CC",
    pastelBorder: "#FFE9A8",
    badgeText: "#8F650E",
    inMegaMenu: true,
  },
  {
    slug: "home-living",
    label: "Гэр ахуй",
    enLabel: "HOME & LIVING",
    pastelBg: "#DFF7E8",
    pastelBorder: "#CFF1DC",
    badgeText: "#2A724B",
    inMegaMenu: true,
  },
  {
    slug: "jewelry",
    label: "Гоёл чимэглэл",
    enLabel: "JEWELRY",
    pastelBg: "#E0F2FF",
    pastelBorder: "#C7E7FF",
    badgeText: "#286694",
    inMegaMenu: true,
  },
  {
    slug: "slippers",
    label: "Таавчиг",
    enLabel: "SLIPPERS",
    pastelBg: "#FFE8EF",
    pastelBorder: "#FFD8E5",
    badgeText: "#B93764",
    inMegaMenu: true,
  },
  {
    slug: "electronics",
    label: "Цахилгаан бараа",
    enLabel: "TECH & GADGETS",
    pastelBg: "#E3F3FF",
    pastelBorder: "#C7E7FF",
    badgeText: "#286694",
    inMegaMenu: true,
  },
  {
    slug: "hair-towels",
    label: "Толгойн аксессуар",
    enLabel: "HAIR & TOWELS",
    pastelBg: "#F3EAFF",
    pastelBorder: "#DCCFFF",
    badgeText: "#6C45A8",
    inMegaMenu: true,
  },
  {
    slug: "neck-pillows",
    label: "Хүзүүний дэр",
    enLabel: "NECK PILLOWS",
    pastelBg: "#E4F8EC",
    pastelBorder: "#CFF1DC",
    badgeText: "#2A724B",
    inMegaMenu: true,
  },
  {
    slug: "eye-masks",
    label: "Нүдний хаалт",
    enLabel: "EYE MASKS",
    pastelBg: "#FFF4D1",
    pastelBorder: "#FFE9A8",
    badgeText: "#8F650E",
    inMegaMenu: true,
  },
  {
    slug: "party-shop",
    label: "Party shop",
    enLabel: "PARTY SHOP",
    pastelBg: "#FFE4EE",
    pastelBorder: "#FFB7CD",
    badgeText: "#B93764",
    inMegaMenu: true,
  },
  {
    slug: "seasonal",
    label: "Улирлын бараа",
    enLabel: "SEASONAL",
    pastelBg: "#E2F2FF",
    pastelBorder: "#C7E7FF",
    badgeText: "#286694",
    inMegaMenu: true,
  },
  {
    slug: "wallets",
    label: "Түрүүвч",
    enLabel: "WALLETS",
    pastelBg: "#FCE8F0",
    pastelBorder: "#FFD8E5",
    badgeText: "#B93764",
    inMegaMenu: false,
  },
  {
    slug: "belts",
    label: "Бүс",
    enLabel: "BELTS",
    pastelBg: "#FFF4D4",
    pastelBorder: "#FFE9A8",
    badgeText: "#8F650E",
    inMegaMenu: false,
  },
];

export function formatMnt(amount: number | null | undefined): string {
  if (amount == null || !Number.isFinite(amount)) return "Үнэ лавлах";
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export interface EffectivePricing {
  currentPrice: number | null;
  originalPrice: number | null;
  isOnSale: boolean;
  discountPercent: number;
}

export function getEffectivePricing(product: Product): EffectivePricing {
  const base = product.price;
  const sale = product.salePrice;
  if (sale !== null && base !== null && sale > 0 && sale < base) {
    return {
      currentPrice: sale,
      originalPrice: base,
      isOnSale: true,
      discountPercent: Math.round(((base - sale) / base) * 100),
    };
  }
  return { currentPrice: base, originalPrice: null, isOnSale: false, discountPercent: 0 };
}

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getProductById(id: number): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductsByGroup(slug: XimiGroupSlug): Product[] {
  return catalog.products.filter((p) => p.groupSlug === slug);
}

export function getGroupCount(slug: XimiGroupSlug): number {
  return getProductsByGroup(slug).length;
}

export function getGroupPreviewImage(slug: XimiGroupSlug): string {
  const inStockMatch = catalog.products.find(
    (p) => p.groupSlug === slug && p.inStock && Boolean(p.thumbnail)
  );
  if (inStockMatch?.thumbnail) return inStockMatch.thumbnail;
  const anyMatch = catalog.products.find((p) => p.groupSlug === slug && Boolean(p.thumbnail));
  return anyMatch?.thumbnail || "/images/hero-ximivogue.webp";
}

export function getTrendingProducts(limit = 8): Product[] {
  const out: Product[] = [];
  const seen = new Set<number>();
  for (const id of catalog.bestsellerIds) {
    const p = catalog.products.find((x) => x.id === id && Boolean(x.thumbnail));
    if (p && !seen.has(p.id)) {
      out.push(p);
      seen.add(p.id);
    }
    if (out.length >= limit) break;
  }
  if (out.length < limit) {
    for (const p of catalog.products) {
      if (p.inStock && p.featured && p.thumbnail && !seen.has(p.id)) {
        out.push(p);
        seen.add(p.id);
      }
      if (out.length >= limit) break;
    }
  }
  return out;
}

export function getSaleProducts(limit = 8): Product[] {
  return catalog.products
    .filter((p) => getEffectivePricing(p).isOnSale && Boolean(p.thumbnail))
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, limit);
}

export function getNewArrivals(limit = 8, excludeIds: number[] = []): Product[] {
  const excluded = new Set(excludeIds);
  return [...catalog.products]
    .filter((p) => Boolean(p.thumbnail) && !excluded.has(p.id))
    .sort((a, b) => Date.parse(b.createdAt || "0") - Date.parse(a.createdAt || "0"))
    .slice(0, limit);
}

export function getEverydayEssentials(limit = 6): Product[] {
  const slugs: XimiGroupSlug[] = ["slippers", "wallets", "hair-towels", "neck-pillows", "eye-masks", "belts"];
  const picked: Product[] = [];
  const seen = new Set<number>();
  for (const slug of slugs) {
    const p = catalog.products.find(
      (x) => x.groupSlug === slug && x.inStock && Boolean(x.thumbnail) && !seen.has(x.id)
    );
    if (p) {
      picked.push(p);
      seen.add(p.id);
    }
  }
  return picked.slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return catalog.products
    .filter(
      (p) =>
        p.id !== product.id &&
        Boolean(p.thumbnail) &&
        (p.categoryId === product.categoryId || p.groupSlug === product.groupSlug)
    )
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, limit);
}
