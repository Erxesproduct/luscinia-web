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

export function getProductsByFlavor(flavorKey: string): Product[] {
  return CATALOG.products.filter((p) => p.brandSlug === "marvis" && p.flavorKey === flavorKey && p.inStock);
}

export function getProductsByRoutine(routine: RoutineSlug): Product[] {
  return CATALOG.products.filter((p) => p.inStock && p.routines.includes(routine));
}

export function getArticles(): ArticleItem[] {
  return CATALOG.articles;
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
