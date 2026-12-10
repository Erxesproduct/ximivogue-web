import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const ROOT = process.cwd();
const DATA_OUT = path.join(ROOT, "src", "data", "catalog.json");
const IMG_ROOT = path.join(ROOT, "public", "images");
const PROD_IMG_DIR = path.join(IMG_ROOT, "products");
fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
fs.mkdirSync(PROD_IMG_DIR, { recursive: true });

const USER_HERO_SRC =
  "C:\\Users\\PC\\.t3\\userdata\\attachments\\4eed7f0d-7473-4e69-b7d5-93aecefcb5bd-cac569c7-969e-492d-b698-88e9c621ddd2.png";

function parseJsonSafe(val, fallback) {
  if (!val) return fallback;
  if (typeof val !== "string") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}

function stripHtml(html) {
  if (!html) return "";
  return String(html)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function safeWebpName(url) {
  const u = new URL(url);
  const base = path
    .basename(u.pathname, path.extname(u.pathname))
    .replace(/[^a-zA-Z0-9_-]/g, "");
  const hash = crypto.createHash("sha1").update(url).digest("hex").slice(0, 8);
  const stem = base ? `${base.slice(0, 32)}-${hash}` : hash;
  return `${stem}.webp`;
}

async function fetchBufferWithRetry(url, attempts = 3) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 350 * (i + 1)));
    }
  }
  throw lastErr;
}

async function fetchPageProps(pageNum, attempts = 3) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(`https://ximivogue.mn/products?page=${pageNum}`, {
        signal: AbortSignal.timeout(25000),
      });
      if (!res.ok) throw new Error(`Page ${pageNum} HTTP ${res.status}`);
      const html = await res.text();
      const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
      if (!m) throw new Error(`No __NEXT_DATA__ on page ${pageNum}`);
      return JSON.parse(m[1]).props.pageProps;
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
  throw lastErr;
}

// Map every XimiVogue Zochil category ID into one of the clean storefront slugs
const ROOT_SLUG_MAP = {
  264330: "slippers",       // Таавчиг
  264250: "hair-towels",    // Толгойн кист, алчуур
  237520: "neck-pillows",   // Хүзүүний дэр
  205572: "eye-masks",      // Нүдний хаалт
  201917: "wallets",        // Түрүүвч
  157923: "party-shop",     // Party shop
  147380: "belts",          // Бүс
  80496: "stationery",      // Бичиг хэрэг (incl. цүнх, дэвтэр, бэлэгний уут)
  80483: "electronics",     // Цахилгаан бараа
  80482: "toys-plush",      // Тоглоом болон чихмэл
  80481: "seasonal",        // Улирлын бараа
  80480: "jewelry",         // Гоёл чимэглэл (incl. үсний гоёл, түлхүүрийн оосор)
  80479: "beauty",          // Гоо сайхан
  80478: "home-living",     // Гэр ахуй (incl. аяга, гал тогоо, хадгалах сав)
};

function resolveGroupSlug(raw, categoryById) {
  const catId = Number(raw.category_id || 0);
  if (ROOT_SLUG_MAP[catId]) return ROOT_SLUG_MAP[catId];
  const cat = categoryById.get(catId);
  if (cat?.parent_id && ROOT_SLUG_MAP[cat.parent_id]) {
    return ROOT_SLUG_MAP[cat.parent_id];
  }
  const hay = `${raw.name || ""} ${cat?.name || ""}`.toLowerCase();
  if (/(чихмэл|тоглоом|plush|toy|кукла|бамбарууш)/i.test(hay)) return "toys-plush";
  if (/(таавчиг|slipper)/i.test(hay)) return "slippers";
  if (/(дэр|pillow)/i.test(hay)) return "neck-pillows";
  if (/(нүдний хаалт|eye mask)/i.test(hay)) return "eye-masks";
  if (/(түрүүвч|wallet)/i.test(hay)) return "wallets";
  if (/(дэвтэр|үзэг|бал|бичиг|цүнх|bag|pouch)/i.test(hay)) return "stationery";
  if (/(гоо сайхан|багс|толь|хумс|маск|beauty|makeup)/i.test(hay)) return "beauty";
  if (/(ээмэг|зүүлт|бөгж|үсний|түлхүүр|хавчаар)/i.test(hay)) return "jewelry";
  if (/(цахилгаан|чихэвч|кабель|цэнэглэгч|сэнс|гэрэл|usb)/i.test(hay)) return "electronics";
  return "home-living";
}

async function main() {
  console.log("1. Converting user-supplied Hero image to WebP...");
  if (fs.existsSync(USER_HERO_SRC)) {
    const heroOut = path.join(IMG_ROOT, "hero-ximivogue.webp");
    await sharp(USER_HERO_SRC)
      .rotate()
      .resize({ width: 1680, withoutEnlargement: true })
      .webp({ quality: 84, effort: 4 })
      .toFile(heroOut);
    console.log(`Hero WebP ready (${Math.round(fs.statSync(heroOut).size / 1024)}KB)`);
  } else {
    console.warn("WARNING: User hero source not found at", USER_HERO_SRC);
  }

  console.log("2. Fetching page 1 and shop metadata from ximivogue.mn...");
  const p1 = await fetchPageProps(1);
  const totalCount = Number(p1.totalCount || 0);
  const perPage = p1.products.length || 24;
  const totalPages = Math.max(1, Math.ceil(totalCount / perPage));
  console.log(`Total products: ${totalCount}, pages: ${totalPages}`);

  const allRawProducts = [...p1.products];
  const pages = Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
  for (let i = 0; i < pages.length; i += 6) {
    const batch = pages.slice(i, i + 6);
    const results = await Promise.all(batch.map((pg) => fetchPageProps(pg)));
    for (const r of results) {
      if (Array.isArray(r.products)) allRawProducts.push(...r.products);
    }
    if ((i / 6) % 2 === 0 || i + 6 >= pages.length) {
      console.log(`Fetched up to page ${batch[batch.length - 1]}/${totalPages} (${allRawProducts.length} rows)`);
    }
  }

  const byId = new Map();
  for (const p of allRawProducts) {
    if (p && p.id && !byId.has(p.id)) byId.set(p.id, p);
  }
  const uniqueRaw = [...byId.values()];
  console.log(`Unique products extracted: ${uniqueRaw.length}`);

  // Fetch posts, banners, videos, and about page text
  const [postsRes, bannersRes, videosRes, aboutHtml] = await Promise.all([
    fetch("https://api.zochil.io/v3/storefront/posts/6465")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .catch(() => ({ data: [] })),
    fetch("https://api.zochil.io/v3/storefront/banners/6465")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .catch(() => ({ data: [] })),
    fetch("https://api.zochil.io/v3/storefront/product-videos/list/?shop_id=6465")
      .then((r) => (r.ok ? r.json() : { data: [] }))
      .catch(() => ({ data: [] })),
    fetch("https://ximivogue.mn/about")
      .then((r) => (r.ok ? r.text() : ""))
      .catch(() => ""),
  ]);

  let aboutBody = "";
  const aboutMatch = aboutHtml.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (aboutMatch) {
    try {
      const nd = JSON.parse(aboutMatch[1]);
      aboutBody = stripHtml(nd.props?.pageProps?.page?.body || "");
    } catch {}
  }

  const rawShop = p1.shop || p1.currentShop;
  const rawCategories = p1.categories || [];
  const bestsellerIds = (p1.bestsellerIds || []).map((id) => Number(id));

  const categoryById = new Map();
  for (const c of rawCategories) {
    categoryById.set(c.id, c);
    for (const ch of c.children || []) categoryById.set(ch.id, ch);
  }

  // Collect primary thumbnails + logo + banners + post covers to convert to local WebP
  const toConvert = new Set();
  if (rawShop.logo) toConvert.add(rawShop.logo);
  for (const b of bannersRes.data || []) if (b.image) toConvert.add(b.image);
  for (const post of postsRes.data || []) if (post.image) toConvert.add(post.image);

  const products = uniqueRaw.map((raw) => {
    const imgsRaw = parseJsonSafe(raw.images, []);
    const images = [];
    if (Array.isArray(imgsRaw)) {
      for (const item of imgsRaw) {
        const u = typeof item === "string" ? item : item?.url;
        if (u && typeof u === "string" && u.startsWith("http")) images.push(u);
      }
    }
    if (raw.image && typeof raw.image === "string" && raw.image.startsWith("http") && !images.includes(raw.image)) {
      images.unshift(raw.image);
    }

    // Always convert primary thumbnail to local WebP for instant card loads
    if (images[0]) toConvert.add(images[0]);

    const price = raw.price != null ? Math.round(Number(raw.price)) : null;
    const rawSale = raw.sale_price != null ? Math.round(Number(raw.sale_price)) : null;
    const salePrice = rawSale && price && rawSale > 0 && rawSale < price ? rawSale : null;

    const cat = categoryById.get(raw.category_id);
    const parentCat = cat?.parent_id ? categoryById.get(cat.parent_id) : cat;
    const groupSlug = resolveGroupSlug(raw, categoryById);
    const stockNum = typeof raw.stock === "number" ? raw.stock : Number(raw.stock ?? 0);

    const variants = Array.isArray(raw.variants)
      ? raw.variants.map((v) => ({
          id: v.id,
          label: v.name || v.title || v.option_value || "",
          price: v.price != null ? Math.round(Number(v.price)) : price,
          salePrice: v.sale_price != null && Number(v.sale_price) > 0 ? Math.round(Number(v.sale_price)) : null,
          stock: typeof v.stock === "number" ? v.stock : null,
        }))
      : [];

    return {
      id: Number(raw.id),
      name: String(raw.name || "").trim(),
      sku: String(raw.sku || "").trim(),
      price,
      salePrice,
      stock: Number.isFinite(stockNum) ? stockNum : 0,
      inStock: stockNum > 0,
      featured: Boolean(raw.featured),
      isBestseller: bestsellerIds.includes(Number(raw.id)),
      categoryId: raw.category_id ? Number(raw.category_id) : null,
      categoryName: String(cat?.name || "").trim(),
      parentCategoryId: parentCat?.id ? Number(parentCat.id) : null,
      parentCategoryName: String(parentCat?.name || "").trim(),
      groupSlug,
      thumbnail: images[0] || "",
      hoverImage: images[1] || "",
      images,
      description: stripHtml(raw.description || ""),
      videoUrl: raw.product_video_url || null,
      variants,
      createdAt: raw.created_at || "",
      sourceUrl: `https://ximivogue.mn/products/${raw.id}`,
    };
  });

  console.log(`3. Converting ${toConvert.size} primary thumbnails, banners, posts, and logo to WebP...`);
  const urlList = [...toConvert];
  const urlToLocal = new Map();
  let origBytes = 0;
  let webpBytes = 0;
  let ok = 0;
  let fail = 0;
  let idx = 0;

  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= urlList.length) break;
      const url = urlList[i];
      const isLogo = url === rawShop.logo;
      const fileName = isLogo ? "ximivogue-logo.webp" : safeWebpName(url);
      const outPath = isLogo ? path.join(IMG_ROOT, fileName) : path.join(PROD_IMG_DIR, fileName);
      const publicPath = isLogo ? `/images/${fileName}` : `/images/products/${fileName}`;

      try {
        if (fs.existsSync(outPath) && fs.statSync(outPath).size > 200) {
          webpBytes += fs.statSync(outPath).size;
          urlToLocal.set(url, publicPath);
          ok++;
        } else {
          const buf = await fetchBufferWithRetry(url);
          origBytes += buf.length;
          const width = isLogo ? 256 : 640;
          const quality = isLogo ? 85 : 74;
          const outBuf = await sharp(buf)
            .rotate()
            .resize({ width, withoutEnlargement: true })
            .webp({ quality, effort: 4 })
            .toBuffer();
          fs.writeFileSync(outPath, outBuf);
          webpBytes += outBuf.length;
          urlToLocal.set(url, publicPath);
          ok++;
        }
      } catch (err) {
        fail++;
        if (fail <= 10) console.error(`IMG FAIL ${url}: ${err.message}`);
      }

      if ((ok + fail) % 150 === 0 || ok + fail === urlList.length) {
        console.log(`WebP progress: ${ok + fail}/${urlList.length} (ok=${ok}, fail=${fail})`);
      }
    }
  }

  await Promise.all(Array.from({ length: 16 }, () => worker()));

  const mapUrl = (u) => (u && urlToLocal.has(u) ? urlToLocal.get(u) : u || "");

  const catalog = {
    importedAt: new Date().toISOString(),
    source: "https://ximivogue.mn/",
    shop: {
      id: Number(rawShop.id),
      name: rawShop.name || "XimiVogue Mongolia",
      logo: mapUrl(rawShop.logo),
      description: String(rawShop.description || "").trim(),
      aboutBody,
      phone: String(rawShop.phone || "88431887").trim(),
      email: String(rawShop.email || "bumbugurmarketing@gmail.com").trim(),
      address: String(rawShop.address || "").trim(),
      facebookUrl: rawShop.facebook_url || "https://www.facebook.com/XimivogueMongoliaOfficial/",
      instagramUrl: rawShop.instagram_url || "https://www.instagram.com/ximivogue.mongolia/",
      youtubeUrl: rawShop.youtube_url || "https://www.youtube.com/c/XIMIVOGUE/",
      deliveryRule: String(rawShop.delivery_rule || "").trim(),
      paymentRule: String(rawShop.payment_rule || "").trim(),
    },
    categories: rawCategories.map((c) => ({
      id: Number(c.id),
      slug: ROOT_SLUG_MAP[c.id] || "home-living",
      name: String(c.name || "").trim(),
      productCount: Number(c.product_count || 0),
      children: (c.children || []).map((ch) => ({
        id: Number(ch.id),
        name: String(ch.name || "").trim(),
        parentId: Number(c.id),
        productCount: Number(ch.product_count || 0),
      })),
    })),
    banners: (bannersRes.data || [])
      .filter((b) => b.status === "enabled" && b.image)
      .map((b) => ({
        id: Number(b.id),
        title: String(b.title || "XIMIVOGUE").trim(),
        image: mapUrl(b.image),
        url: String(b.url || "").trim(),
      })),
    articles: (postsRes.data || []).map((post) => ({
      id: Number(post.id),
      title: String(post.title || "").trim(),
      summary: stripHtml(post.summary || post.body || "").slice(0, 220),
      body: stripHtml(post.body || post.summary || ""),
      image: mapUrl(post.image),
      createdAt: post.created_at || "",
      sourceUrl: `https://ximivogue.mn/posts/${post.id}`,
    })),
    videos: (videosRes.data || []).map((v) => {
      const imgs = parseJsonSafe(v.images, []);
      const thumb = Array.isArray(imgs) && imgs[0]?.url ? imgs[0].url : "";
      return {
        productId: Number(v.id),
        title: String(v.name || "").trim(),
        videoUrl: String(v.product_video_url || "").trim(),
        thumbnail: mapUrl(thumb),
      };
    }),
    bestsellerIds,
    products: products.map((p) => ({
      ...p,
      thumbnail: mapUrl(p.thumbnail),
      images: p.images.map(mapUrl),
    })),
  };

  fs.writeFileSync(DATA_OUT, JSON.stringify(catalog, null, 2) + "\n", "utf8");

  const groupCounts = {};
  for (const p of catalog.products) {
    groupCounts[p.groupSlug] = (groupCounts[p.groupSlug] || 0) + 1;
  }
  console.log("=== XIMIVOGUE IMPORT SUMMARY ===");
  console.log({
    products: catalog.products.length,
    inStock: catalog.products.filter((p) => p.inStock).length,
    onSale: catalog.products.filter((p) => p.salePrice !== null).length,
    bestsellers: catalog.bestsellerIds.length,
    categories: catalog.categories.length,
    articles: catalog.articles.length,
    banners: catalog.banners.length,
    videos: catalog.videos.length,
    groupCounts,
    webpOk: ok,
    webpFail: fail,
    originalMB: +(origBytes / 1024 / 1024).toFixed(2),
    webpMB: +(webpBytes / 1024 / 1024).toFixed(2),
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
