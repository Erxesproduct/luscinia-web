import catalogJson from "@/data/catalog.json";
import type { ArticleItem, BrandInfo, BrandSlug, CatalogData, MarvisFlavorInfo, Product, RoutineSlug } from "./types";

export const CATALOG = catalogJson as unknown as CatalogData;

export function getAllProducts(): Product[] {
  return CATALOG.products;
}

export function getInStockProducts(): Product[] {
  return CATALOG.products.filter((p) => p.inStock);
}

export function getProductById(id: number): Product | undefined {
  return CATALOG.products.find((p) => p.id === id);
}

export function getProductsByBrand(slug: BrandSlug, onlyInStock = false): Product[] {
  return CATALOG.products.filter((p) => p.brandSlug === slug && (!onlyInStock || p.inStock));
}

export function getBrandBySlug(slug: string): BrandInfo | undefined {
  return CATALOG.brands.find((b) => b.slug === slug);
}

export function getAvailableMarvisFlavors(): MarvisFlavorInfo[] {
  return CATALOG.availableFlavors;
}

export function getAllMarvisFlavors(): MarvisFlavorInfo[] {
  return CATALOG.collectionFlavors && CATALOG.collectionFlavors.length > 0
    ? CATALOG.collectionFlavors
    : CATALOG.availableFlavors.map((f) => ({ ...f, totalCount: f.count, isAvailable: true }));
}

export function getProductsByFlavor(flavorKey: string, includeSoldOut = false): Product[] {
  return CATALOG.products.filter(
    (p) => p.brandSlug === "marvis" && p.flavorKey === flavorKey && (includeSoldOut || p.inStock)
  );
}

export function extractProductSize(name: string): string {
  const m = name.match(/(\d+\s*(?:x\s*\d+\s*)?(?:ml|g|гр|мл|pcs|ш))/i);
  const fluorideFree = /фторгүй/i.test(name);
  const base = m ? m[1].replace(/\s+/g, "").toLowerCase() : "";
  if (base && fluorideFree) return `${base} · Фторгүй`;
  if (base) return base;
  if (fluorideFree) return "Фторгүй";
  return "";
}

export function getProductsByRoutine(routine: RoutineSlug): Product[] {
  return CATALOG.products.filter((p) => p.inStock && p.routines.includes(routine));
}

export function getArticles(includeArchived = false): ArticleItem[] {
  if (includeArchived) return CATALOG.articles;
  return CATALOG.articles.filter((a) => !a.isArchivedPromo);
}

export function getArchivedArticles(): ArticleItem[] {
  return CATALOG.articles.filter((a) => Boolean(a.isArchivedPromo));
}

export function getArticleById(id: number): ArticleItem | undefined {
  return CATALOG.articles.find((a) => a.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameBrand = CATALOG.products.filter(
    (p) => p.id !== product.id && p.inStock && p.brandSlug === product.brandSlug
  );
  const sameSub = sameBrand.filter((p) => p.subCategorySlug === product.subCategorySlug);
  const combined = [...sameSub, ...sameBrand.filter((p) => p.subCategorySlug !== product.subCategorySlug)];
  return combined.slice(0, limit);
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}
