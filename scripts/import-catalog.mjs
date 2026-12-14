import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const SHOP_URL = "https://luscinia.mn";
const API_BASE = "https://api.zochil.io/v3";
const SHOP_ID = 16964;

const ATTACHED_SCENES = [
  {
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\a2d86be4-4c5d-43aa-9b26-6825bcc93180-9ef052dc-3293-465d-b707-f5734abc9aa3.png",
    out: "hero-luscinia.webp",
    maxW: 1920,
    maxH: 1200,
    quality: 86,
  },
  {
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\a2d86be4-4c5d-43aa-9b26-6825bcc93180-02826e4e-09ba-4712-9242-48c08a68e732.png",
    out: "marvis-garden.webp",
    maxW: 1400,
    maxH: 1400,
    quality: 85,
  },
  {
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\a2d86be4-4c5d-43aa-9b26-6825bcc93180-5dfb15d0-e584-493f-abe2-7a2588706250.png",
    out: "proraso-barber.webp",
    maxW: 1400,
    maxH: 1400,
    quality: 85,
  },
  {
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\a2d86be4-4c5d-43aa-9b26-6825bcc93180-dff91cc4-5918-4473-9948-34a5256279f3.png",
    out: "valobra-giftbox.webp",
    maxW: 1400,
    maxH: 1400,
    quality: 85,
  },
  {
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\a2d86be4-4c5d-43aa-9b26-6825bcc93180-2eed0579-51ea-4db9-acf7-31e80bfd153b.png",
    out: "atelier-flatlay.webp",
    maxW: 1600,
    maxH: 1200,
    quality: 85,
  },
];

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const IMG_DIR = path.join(ROOT, "public", "images");
const PROD_IMG_DIR = path.join(IMG_DIR, "products");
const BRAND_IMG_DIR = path.join(IMG_DIR, "brands");
const ARTICLE_IMG_DIR = path.join(IMG_DIR, "articles");
const BANNER_IMG_DIR = path.join(IMG_DIR, "banners");
const SCENE_IMG_DIR = path.join(IMG_DIR, "scenes");

for (const dir of [DATA_DIR, IMG_DIR, PROD_IMG_DIR, BRAND_IMG_DIR, ARTICLE_IMG_DIR, BANNER_IMG_DIR, SCENE_IMG_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanText(value) {
  if (!value || typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/\u2028/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function stripHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html
    .replace(/<img[^>]*>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|h1|h2|h3|h4|div|tr)>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function extractNextProps(html) {
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error("Could not find __NEXT_DATA__ script");
  return JSON.parse(match[1])?.props?.pageProps || {};
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.json();
}

function parseJsonSafe(str, fallback = []) {
  if (!str) return fallback;
  if (typeof str !== "string") return str;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function hashUrl(url) {
  return crypto.createHash("sha1").update(url).digest("hex").slice(0, 14);
}

const convertedUrlMap = new Map();

async function downloadToWebp(url, destDir, publicPrefix, maxDim = 900, quality = 82, fixedName = null) {
  if (!url || typeof url !== "string" || !url.startsWith("http")) return null;
  const key = `${publicPrefix}:${fixedName || url}:${maxDim}`;
  if (convertedUrlMap.has(key)) return convertedUrlMap.get(key);

  const fileName = fixedName || `${hashUrl(url)}.webp`;
  const absPath = path.join(destDir, fileName);
  const publicPath = `${publicPrefix}/${fileName}`;

  if (fs.existsSync(absPath) && fs.statSync(absPath).size > 200) {
    convertedUrlMap.set(key, publicPath);
    return publicPath;
  }

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0", Accept: "image/*,*/*;q=0.8" },
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) return null;
    await sharp(buf)
      .rotate()
      .resize(maxDim, maxDim, { fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toFile(absPath);
    convertedUrlMap.set(key, publicPath);
    return publicPath;
  } catch {
    return null;
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => next()));
  return results;
}

function extractImages(raw) {
  const urls = [];
  const parsed = parseJsonSafe(raw.images, []);
  if (Array.isArray(parsed)) {
    for (const entry of parsed) {
      if (typeof entry === "string" && entry.startsWith("http")) urls.push(entry);
      else if (entry?.url && typeof entry.url === "string" && entry.url.startsWith("http")) {
        urls.push(entry.url);
      }
    }
  }
  if (raw.image && typeof raw.image === "string" && raw.image.startsWith("http") && !urls.includes(raw.image)) {
    urls.unshift(raw.image);
  }
  if (raw.thumbnail && typeof raw.thumbnail === "string" && raw.thumbnail.startsWith("http") && !urls.includes(raw.thumbnail)) {
    urls.unshift(raw.thumbnail);
  }
  return Array.from(new Set(urls));
}

function resolveBrand(raw) {
  const name = (raw.name || "").toLowerCase();
  const bid = Number(raw.brand_id || 0);
  const cats = Array.isArray(raw.categories) ? raw.categories.map(Number) : [];

  if (bid === 5124 || name.includes("marvis") || cats.includes(169577)) {
    return { slug: "marvis", name: "MARVIS" };
  }
  if (bid === 5128 || name.includes("tenax") || cats.includes(169580)) {
    return { slug: "tenax", name: "TENAX" };
  }
  if (bid === 5127 || name.includes("valobra") || cats.includes(169579)) {
    return { slug: "valobra", name: "VALOBRA" };
  }
  if (bid === 5125 || name.includes("proraso") || name.includes("floid") || cats.includes(169578)) {
    return { slug: "proraso", name: "PRORASO" };
  }
  return { slug: "proraso", name: "PRORASO" };
}

function resolveSubCategory(brandSlug, raw) {
  const name = (raw.name || "").toLowerCase();
  const cats = Array.isArray(raw.categories) ? raw.categories.map(Number) : [];

  if (brandSlug === "marvis") {
    if (/gift|box|pack|kit|set|flavours/i.test(name)) return { slug: "gift-sets", label: "Бэлгийн багц" };
    if (/mouthwash|ам зайлагч/i.test(name) || cats.includes(169584)) return { slug: "mouthwash", label: "Ам зайлагч" };
    if (/toothbrush|сойз/i.test(name) || cats.includes(169583)) return { slug: "toothbrushes", label: "Шүдний сойз" };
    return { slug: "toothpaste", label: "Шүдний оо" };
  }

  if (brandSlug === "proraso") {
    if (/kit|duo\s*pack|duopack|vintage\s*select/i.test(name)) return { slug: "gift-kits", label: "Бэлгийн багц" };
    if (/shavette|brush|comb|mug|dispenser|spray|сав/i.test(name)) return { slug: "accessories", label: "Мэргэжлийн хэрэгсэл" };
    if (/after\s*shave|aftershave|lotion|cologne|stone|repair\s*gel|floid/i.test(name)) return { slug: "aftershave", label: "Сахлын дараах арчилгаа" };
    if (/beard\s*(oil|balm|shampoo|exfoliat|treat)|hot\s*oil/i.test(name)) return { slug: "beard-care", label: "Сахал арчилгаа" };
    return { slug: "shaving", label: "Сахал хусалт" };
  }

  if (brandSlug === "tenax") {
    if (/pomade/i.test(name)) return { slug: "pomade", label: "Үсний помад" };
    if (/gel/i.test(name)) return { slug: "hair-gel", label: "Үсний гел" };
    return { slug: "styling", label: "Үс арчилгаа & засалт" };
  }

  // valobra
  if (/gift\s*box/i.test(name)) return { slug: "gift-boxes", label: "Бэлгийн хайрцаг" };
  if (/classiche|1903/i.test(name)) return { slug: "collections", label: "Цуглуулга" };
  return { slug: "soap", label: "Гар хийцийн саван" };
}

const MARVIS_FLAVORS = [
  { key: "classic-strong-mint", name: "Classic Strong Mint", mnNote: "Сонгодог хүчтэй гаа", color: "#1E5631", match: /classic\s*strong\s*mint|strong\s*mint/i },
  { key: "jasmin-mint", name: "Jasmin Mint", mnNote: "Мэлрэг цэцэг ба гаа", color: "#6E5A8A", match: /jasmin/i },
  { key: "cinnamon-mint", name: "Cinnamon Mint", mnNote: "Шанцай ба сэргэг гаа", color: "#9E2A2B", match: /cinnamon/i },
  { key: "ginger-mint", name: "Ginger Mint", mnNote: "Цагаан гааны дулаан амт", color: "#C87D28", match: /ginger/i },
  { key: "anise-mint", name: "Anise Mint", mnNote: "Од гоньд ба сэргэг гаа", color: "#1E6F78", match: /anise/i },
  { key: "whitening-mint", name: "Whitening Mint", mnNote: "Цайруулах мөсөн гаа", color: "#8B95A1", match: /(?<!smokers\s)whitening\s*mint/i },
  { key: "smokers-whitening", name: "Smokers Whitening Mint", mnNote: "Толбо арилгах хүчтэй цайруулагч", color: "#6D7682", match: /smokers\s*whitening/i },
  { key: "black-forest", name: "Black Forest", mnNote: "Хар интоор ба шоколадтай гаа", color: "#4A1C2A", match: /black\s*forest/i },
  { key: "orange-blossom", name: "Orange Blossom", mnNote: "Жүржийн цэцгийн зөөлөн амт", color: "#D46A34", match: /orange\s*blossom/i },
  { key: "dreamy-osmanthus", name: "Dreamy Osmanthus", mnNote: "Османтус цэцэг ба жимсний нот", color: "#D18D2F", match: /osmanthus/i },
  { key: "aquatic-mint", name: "Aquatic Mint", mnNote: "Далайн сэргэг амт", color: "#226597", match: /aquatic/i },
  { key: "amarelli-licorice", name: "Amarelli Licorice", mnNote: "Чихэр өвс ба сонгодог гаа", color: "#2B2B2B", match: /licorice|amarelli/i },
  { key: "sensitive-gums", name: "Sensitive Gums", mnNote: "Эмзэг буйланд зориулсан зөөлөн гаа", color: "#B57B84", match: /sensitive\s*gum/i },
  { key: "blossom-tea", name: "Blossom Tea", mnNote: "Цэцэгт цайны анхилуун амт", color: "#C57C8A", match: /blossom\s*tea/i },
  { key: "sinuous-lily", name: "Sinuous Lily", mnNote: "Сараана цэцэг ба зөөлөн гаа", color: "#2D7D82", match: /sinuous\s*lily/i },
  { key: "spearmint", name: "Spearmint", mnNote: "Цэвэр ногоон гаа", color: "#2A7B56", match: /spearmint/i },
];

function detectFlavor(brandSlug, name) {
  if (brandSlug !== "marvis") return null;
  for (const f of MARVIS_FLAVORS) {
    if (f.match.test(name)) return f.key;
  }
  return null;
}

function detectRoutines(brandSlug, subCatSlug, name) {
  const routines = new Set();
  if (brandSlug === "marvis") {
    if (subCatSlug === "toothpaste" || subCatSlug === "toothbrushes") routines.add("daily-oral");
    if (subCatSlug === "mouthwash" || /mint|spearmint/i.test(name)) routines.add("fresh-breath");
    if (subCatSlug === "gift-sets") routines.add("gift-selection");
  }
  if (brandSlug === "proraso") {
    if (subCatSlug === "shaving" || subCatSlug === "aftershave" || subCatSlug === "accessories") {
      routines.add("traditional-shaving");
    }
    if (subCatSlug === "beard-care" || /beard/i.test(name)) routines.add("beard-care");
    if (subCatSlug === "gift-kits") routines.add("gift-selection");
  }
  if (brandSlug === "tenax") {
    routines.add("hair-styling");
  }
  if (brandSlug === "valobra") {
    routines.add("gift-selection");
    if (subCatSlug === "soap") routines.add("daily-oral"); // Wait — Valobra is body/hand soap, not oral! Only gift-selection + bath/grooming
    routines.delete("daily-oral");
  }
  return Array.from(routines);
}

function buildVerifiedSummary(brandName, subLabel, name, flavorKey) {
  const flavorObj = flavorKey ? MARVIS_FLAVORS.find((f) => f.key === flavorKey) : null;
  if (flavorObj) {
    return `Италийн ${brandName} брэндийн ${flavorObj.mnNote} амттай ${subLabel.toLowerCase()}. Албан ёсны дистрибьютер Luscinia-аас.`;
  }
  return `Италийн ${brandName} брэндийн албан ёсны ${subLabel.toLowerCase()} — ${name}.`;
}

async function main() {
  console.log("1. Converting official Luscinia editorial & hero images to local WebP...");
  for (const scene of ATTACHED_SCENES) {
    if (!fs.existsSync(scene.src)) {
      throw new Error(`Missing attached image: ${scene.src}`);
    }
    await sharp(scene.src)
      .rotate()
      .resize(scene.maxW, scene.maxH, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: scene.quality, effort: 5 })
      .toFile(path.join(SCENE_IMG_DIR, scene.out));
    console.log(`   Saved public/images/scenes/${scene.out}`);
  }

  console.log("2. Fetching Luscinia product catalog from luscinia.mn...");
  const page1Html = await fetchHtml(`${SHOP_URL}/products?page=1`);
  const pp1 = extractNextProps(page1Html);

  const shop = pp1.shop || pp1.currentShop || {};
  const bestsellerIds = (pp1.bestsellerIds || []).map((id) => Number(id));
  const totalCount = Number(pp1.totalCount || 118);
  const perPage = Number(pp1.products?.length || 24);
  const totalPages = Math.max(1, Math.ceil(totalCount / perPage));

  const productMap = new Map();
  for (const p of pp1.products || []) {
    if (p?.id) productMap.set(Number(p.id), p);
  }

  const pageNums = [];
  for (let pg = 2; pg <= totalPages; pg++) pageNums.push(pg);
  await runPool(pageNums, 4, async (pg) => {
    const html = await fetchHtml(`${SHOP_URL}/products?page=${pg}`);
    const pp = extractNextProps(html);
    for (const p of pp.products || []) {
      if (p?.id) productMap.set(Number(p.id), p);
    }
  });
  console.log(`   Collected ${productMap.size} unique products across ${totalPages} pages.`);

  console.log("3. Fetching individual product detail pages (exact inventory, descriptions, images)...");
  const rawList = Array.from(productMap.values());
  const detailMap = new Map();
  let done = 0;

  await runPool(rawList, 8, async (item) => {
    const catId =
      item.category_id ||
      (Array.isArray(item.categories) && item.categories[0]) ||
      169577;
    try {
      const html = await fetchHtml(`${SHOP_URL}/products/${catId}/${item.id}`);
      const pp = extractNextProps(html);
      if (pp.product) detailMap.set(Number(item.id), pp.product);
    } catch {
      // keep list item
    }
    done++;
    if (done % 30 === 0 || done === rawList.length) {
      console.log(`   Detail pages fetched: ${done}/${rawList.length}`);
    }
  });

  console.log("4. Fetching Luscinia articles (/posts), banners, and /about...");
  const [postsHtml, bannersRes, aboutHtml] = await Promise.all([
    fetchHtml(`${SHOP_URL}/posts`).catch(() => ""),
    fetchJson(`${API_BASE}/storefront/banners/${SHOP_ID}`).catch(() => ({ data: [] })),
    fetchHtml(`${SHOP_URL}/about`).catch(() => ""),
  ]);

  const postsRaw = postsHtml ? extractNextProps(postsHtml)?.posts || [] : [];
  const articles = [];
  await runPool(postsRaw, 4, async (post) => {
    let detail = post;
    try {
      const html = await fetchHtml(`${SHOP_URL}/posts/${post.id}`);
      const pp = extractNextProps(html);
      if (pp.post) detail = { ...post, ...pp.post };
    } catch {
      // keep list post
    }
    const localImg = await downloadToWebp(detail.image, ARTICLE_IMG_DIR, "/images/articles", 1000, 82);
    const bodyText = stripHtml(detail.body || detail.summary || "");
    const title = cleanText(detail.title || "").replace(/📣|❗️|🇲🇳|🎁|💖|🐝|💐/g, "").replace(/\s{2,}/g, " ").trim();
    if (!title) return;
    articles.push({
      id: Number(detail.id),
      title,
      summary: bodyText.slice(0, 190) + (bodyText.length > 190 ? "..." : ""),
      body: bodyText,
      image: localImg || "/images/scenes/atelier-flatlay.webp",
      publishedAt: detail.created_at || detail.updated_at || "2024-03-01",
      sourceUrl: `${SHOP_URL}/posts/${detail.id}`,
      socialUrl: "https://www.facebook.com/Marvis.Mongolia",
    });
  });
  articles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  // Deduplicate identical titles (Luscinia had 2 Valentine's Day posts with identical title)
  const seenArticleTitles = new Set();
  const uniqueArticles = [];
  for (const a of articles) {
    const key = a.title.toLowerCase();
    if (seenArticleTitles.has(key)) continue;
    seenArticleTitles.add(key);
    uniqueArticles.push(a);
  }

  // Download Luscinia logo & banners
  const logoLocal = await downloadToWebp(shop.logo, BRAND_IMG_DIR, "/images/brands", 480, 88, "luscinia-logo.webp");
  const banners = [];
  for (const b of bannersRes?.data || []) {
    if (b.status !== "enabled" || !b.image) continue;
    const local = await downloadToWebp(b.image, BANNER_IMG_DIR, "/images/banners", 1400, 84);
    if (local) {
      banners.push({
        id: Number(b.id),
        title: cleanText(b.title || ""),
        description: cleanText(b.description || ""),
        image: local,
        url: b.url || "https://www.facebook.com/Marvis.Mongolia",
      });
    }
  }

  let aboutBody =
    "MARVIS, PRORASO, TENAX, VALOBRA зэрэг Итали улсын тансаг зэрэглэлийн брэндүүдийг Монголд албан ёсны эрхтэйгээр худалдаалж байна.";
  if (aboutHtml) {
    try {
      const ab = extractNextProps(aboutHtml);
      const parsedBody = stripHtml(ab?.page?.body || "");
      if (parsedBody) aboutBody = parsedBody;
    } catch {
      // keep default
    }
  }

  console.log("5. Normalizing products and converting all product images to local WebP...");
  const products = [];
  const usedSkus = new Set();

  await runPool(rawList, 8, async (listItem) => {
    const detail = detailMap.get(Number(listItem.id)) || {};
    const merged = { ...listItem, ...detail };
    const id = Number(merged.id);
    const name = cleanText(merged.name || "");
    if (!name) return;

    const regularPrice = Number(merged.price || 0);
    const salePrice = Number(merged.sale_price || 0);
    if (regularPrice <= 0) return;

    const hasDiscount = salePrice > 0 && salePrice < regularPrice;
    const effectivePrice = hasDiscount ? salePrice : regularPrice;
    const compareAtPrice = hasDiscount ? regularPrice : null;

    // Exact Zochil stock logic:
    // If has_inventory === false, inventory tracking is off -> purchasable when enabled.
    // If has_inventory === true, purchasable ONLY when stock > 0!
    const hasInventory = Boolean(merged.has_inventory);
    const rawStock = merged.stock === null || merged.stock === undefined ? null : Number(merged.stock);
    const isEnabled = (merged.status || "enabled") === "enabled";
    const inStock = isEnabled && (!hasInventory || (rawStock !== null && rawStock > 0));
    const stock = hasInventory ? Math.max(0, rawStock || 0) : 20;

    const brand = resolveBrand(merged);
    const subCat = resolveSubCategory(brand.slug, merged);
    const flavorKey = detectFlavor(brand.slug, name);
    const routines = detectRoutines(brand.slug, subCat.slug, name);

    const imgUrls = extractImages(merged);
    const localImages = [];
    for (const u of imgUrls.slice(0, 6)) {
      const local = await downloadToWebp(u, PROD_IMG_DIR, "/images/products", 900, 82);
      if (local) localImages.push(local);
    }

    const fallbackByBrand = {
      marvis: "/images/scenes/marvis-garden.webp",
      proraso: "/images/scenes/proraso-barber.webp",
      tenax: "/images/scenes/atelier-flatlay.webp",
      valobra: "/images/scenes/valobra-giftbox.webp",
    };

    const thumbnail = localImages[0] || fallbackByBrand[brand.slug];
    const images = localImages.length > 0 ? localImages : [thumbnail];

    const rawDesc = stripHtml(merged.description || merged.short_description || "");
    const description = rawDesc || buildVerifiedSummary(brand.name, subCat.label, name, flavorKey);

    let sku = cleanText(merged.sku || "") || `LS-${id}`;
    if (usedSkus.has(sku.toLowerCase())) {
      sku = `${sku}-${id}`;
    }
    usedSkus.add(sku.toLowerCase());

    products.push({
      id,
      sku,
      name,
      brandSlug: brand.slug,
      brandName: brand.name,
      subCategorySlug: subCat.slug,
      subCategoryLabel: subCat.label,
      price: Math.round(effectivePrice),
      compareAtPrice: compareAtPrice ? Math.round(compareAtPrice) : null,
      discountPercent: compareAtPrice ? Math.round(((compareAtPrice - effectivePrice) / compareAtPrice) * 100) : 0,
      hasInventory,
      stock,
      inStock,
      isBestseller: bestsellerIds.includes(id),
      isFeatured: Boolean(merged.featured),
      flavorKey,
      routines,
      thumbnail,
      images,
      description,
      hasOriginalDescription: Boolean(rawDesc),
      sourceUrl: `${SHOP_URL}/products/${merged.category_id || 169577}/${id}`,
    });
  });

  // Sort: in-stock bestsellers first, then in-stock by brand/id, then sold-out last
  products.sort((a, b) => {
    if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;
    if (a.isBestseller !== b.isBestseller) return a.isBestseller ? -1 : 1;
    return b.id - a.id;
  });

  // Build flavor summary ONLY from purchasable (inStock) Marvis products!
  const availableFlavors = MARVIS_FLAVORS.map((fl) => {
    const matching = products.filter((p) => p.brandSlug === "marvis" && p.flavorKey === fl.key && p.inStock);
    if (matching.length === 0) return null;
    const primary = matching.find((p) => p.subCategorySlug === "toothpaste") || matching[0];
    return {
      key: fl.key,
      name: fl.name,
      mnNote: fl.mnNote,
      color: fl.color,
      count: matching.length,
      primaryProductId: primary.id,
      thumbnail: primary.thumbnail,
      minPrice: Math.min(...matching.map((p) => p.price)),
    };
  }).filter(Boolean);

  // Build brand summaries
  const brandMeta = [
    {
      slug: "marvis",
      name: "MARVIS",
      tagline: "THE ART OF THE SMILE",
      mnTagline: "Өнгөлөг, тансаг Итали амны хөндийн арчилгаа",
      origin: "Флоренц, Итали · 1958 оноос",
      palette: { bg: "#571C2A", accent: "#E8D5CF", ink: "#F4EFE7" },
      heroImage: "/images/scenes/marvis-garden.webp",
      subCategories: [
        { slug: "toothpaste", label: "Шүдний оо" },
        { slug: "mouthwash", label: "Ам зайлагч" },
        { slug: "toothbrushes", label: "Шүдний сойз" },
        { slug: "gift-sets", label: "Бэлгийн багц" },
      ],
    },
    {
      slug: "proraso",
      name: "PRORASO",
      tagline: "THE BARBER TRADITION",
      mnTagline: "Италийн уламжлалт барбер сахлын урлаг",
      origin: "Флоренц, Итали · 1948 оноос",
      palette: { bg: "#243B32", accent: "#C7A878", ink: "#F4EFE7" },
      heroImage: "/images/scenes/proraso-barber.webp",
      subCategories: [
        { slug: "shaving", label: "Сахал хусалт" },
        { slug: "beard-care", label: "Сахал арчилгаа" },
        { slug: "aftershave", label: "Сахлын дараах арчилгаа" },
        { slug: "accessories", label: "Мэргэжлийн хэрэгсэл" },
        { slug: "gift-kits", label: "Бэлгийн багц" },
      ],
    },
    {
      slug: "tenax",
      name: "TENAX",
      tagline: "THE MODERN GENTLEMAN",
      mnTagline: "Орчин үеийн эрчүүдийн үс засалтын брэнд",
      origin: "Флоренц, Итали",
      palette: { bg: "#242424", accent: "#C7A878", ink: "#F4EFE7" },
      heroImage: "/images/scenes/atelier-flatlay.webp",
      subCategories: [
        { slug: "pomade", label: "Үсний помад" },
        { slug: "hair-gel", label: "Үсний гел" },
        { slug: "styling", label: "Үс арчилгаа & засалт" },
      ],
    },
    {
      slug: "valobra",
      name: "VALOBRA",
      tagline: "THE ART OF SOAP",
      mnTagline: "Гар аргаар бүтээсэн Италийн уламжлалт саван ба бэлгийн цуглуулга",
      origin: "Генуя, Итали · 1903 оноос",
      palette: { bg: "#F4EFE7", accent: "#243B32", ink: "#211A17" },
      heroImage: "/images/scenes/valobra-giftbox.webp",
      subCategories: [
        { slug: "soap", label: "Гар хийцийн саван" },
        { slug: "gift-boxes", label: "Бэлгийн хайрцаг" },
        { slug: "collections", label: "Цуглуулга" },
      ],
    },
  ].map((b) => {
    const allB = products.filter((p) => p.brandSlug === b.slug);
    const inStockB = allB.filter((p) => p.inStock);
    return {
      ...b,
      totalCount: allB.length,
      inStockCount: inStockB.length,
    };
  });

  const catalog = {
    generatedAt: new Date().toISOString(),
    source: SHOP_URL,
    shop: {
      id: SHOP_ID,
      name: cleanText(shop.name || "Luscinia"),
      phone: cleanText(shop.phone || "89003184"),
      email: cleanText(shop.email || "bulbul@luscinia.mn"),
      address: cleanText(shop.address || "СБД 1-р хороо, The One Residence хотхон, 26Д байр, 1 тоот"),
      facebook: cleanText(shop.facebook_url || "https://www.facebook.com/Marvis.Mongolia"),
      instagram: cleanText(shop.instagram_url || "https://www.instagram.com/marvis_mongolia/"),
      logo: logoLocal || "/images/scenes/hero-luscinia.webp",
      about: aboutBody,
      hasQpay: Boolean(shop.has_qpay),
      rawDeliveryOptions: shop.delivery_options || [],
    },
    stats: {
      totalProducts: products.length,
      inStockProducts: products.filter((p) => p.inStock).length,
      soldOutProducts: products.filter((p) => !p.inStock).length,
      onSaleProducts: products.filter((p) => p.inStock && p.discountPercent > 0).length,
      availableFlavorCount: availableFlavors.length,
      articleCount: uniqueArticles.length,
    },
    brands: brandMeta,
    availableFlavors,
    articles: uniqueArticles,
    banners,
    products,
  };

  fs.writeFileSync(path.join(DATA_DIR, "catalog.json"), JSON.stringify(catalog, null, 2), "utf8");
  console.log("\n=== IMPORT COMPLETE ===");
  console.log("Stats:", catalog.stats);
  console.log(
    "Brands:",
    brandMeta.map((b) => `${b.name}: ${b.inStockCount} in stock / ${b.totalCount} total`).join(" | ")
  );
  console.log(
    "Available Marvis Flavors:",
    availableFlavors.map((f) => `${f.name} (${f.count})`).join(", ")
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
