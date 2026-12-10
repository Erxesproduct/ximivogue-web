export type XimiGroupSlug =
  | "toys-plush"
  | "slippers"
  | "beauty"
  | "jewelry"
  | "stationery"
  | "home-living"
  | "electronics"
  | "hair-towels"
  | "neck-pillows"
  | "eye-masks"
  | "wallets"
  | "party-shop"
  | "seasonal"
  | "belts";

export interface DeliveryZone {
  id: string;
  title: string;
  description: string;
  fee: number;
  eta: string;
  isPickup?: boolean;
}

export interface StoreBranch {
  id: string;
  name: string;
  address: string;
  hours: string;
  closedNote?: string;
}

export interface ShopMeta {
  id: number;
  name: string;
  logo: string;
  description: string;
  aboutBody: string;
  phone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  deliveryRule: string;
  paymentRule: string;
}

export interface SubCategory {
  id: number;
  name: string;
  parentId: number;
  productCount: number;
}

export interface Category {
  id: number;
  slug: XimiGroupSlug;
  name: string;
  productCount: number;
  children: SubCategory[];
}

export interface Banner {
  id: number;
  title: string;
  image: string;
  url: string;
}

export interface Article {
  id: number;
  title: string;
  summary: string;
  body: string;
  image: string;
  createdAt: string;
  sourceUrl: string;
}

export interface ProductVideo {
  productId: number;
  title: string;
  videoUrl: string;
  thumbnail: string;
}

export interface ProductVariant {
  id: number | string;
  label: string;
  price: number | null;
  salePrice: number | null;
  stock: number | null;
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  price: number | null;
  salePrice: number | null;
  stock: number;
  inStock: boolean;
  featured: boolean;
  isBestseller: boolean;
  categoryId: number | null;
  categoryName: string;
  parentCategoryId: number | null;
  parentCategoryName: string;
  groupSlug: XimiGroupSlug;
  thumbnail: string;
  hoverImage: string;
  images: string[];
  description: string;
  videoUrl: string | null;
  variants: ProductVariant[];
  createdAt: string;
  sourceUrl: string;
}

export interface Catalog {
  importedAt: string;
  source: string;
  shop: ShopMeta;
  categories: Category[];
  banners: Banner[];
  articles: Article[];
  videos: ProductVideo[];
  bestsellerIds: number[];
  products: Product[];
}

export interface CartItem {
  productId: number;
  variantId?: string | number;
  variantLabel?: string;
  name: string;
  image: string;
  unitPrice: number;
  originalPrice?: number | null;
  quantity: number;
}

export type OrderStatus =
  | "pending_payment"
  | "payment_confirmed"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface LocalOrder {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  paymentMode: "qpay_pending_admin_setup" | "bank_transfer_pending";
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  district?: string;
  note?: string;
  deliveryZoneId: string;
  deliveryZoneTitle: string;
  deliveryFee: number;
  subtotal: number;
  total: number;
  items: CartItem[];
}
