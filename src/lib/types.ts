export type BrandSlug = "marvis" | "proraso" | "tenax" | "valobra";

export type RoutineSlug =
  | "daily-oral"
  | "fresh-breath"
  | "traditional-shaving"
  | "beard-care"
  | "hair-styling"
  | "gift-selection";

export type OrderStatusKey =
  | "pending_payment"
  | "payment_verified"
  | "packing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type PaymentMethodKey = "qpay" | "bank_transfer" | "store_pickup_pay";

export type EBarimtRecipientType = "individual" | "organization";

export interface Product {
  id: number;
  sku: string;
  name: string;
  brandSlug: BrandSlug;
  brandName: string;
  subCategorySlug: string;
  subCategoryLabel: string;
  price: number;
  compareAtPrice: number | null;
  discountPercent: number;
  hasInventory: boolean;
  stock: number;
  inStock: boolean;
  isBestseller: boolean;
  isFeatured: boolean;
  flavorKey: string | null;
  routines: RoutineSlug[];
  thumbnail: string;
  images: string[];
  description: string;
  hasOriginalDescription: boolean;
  sourceUrl: string;
}

export interface BrandSubCategory {
  slug: string;
  label: string;
}

export interface BrandInfo {
  slug: BrandSlug;
  name: string;
  tagline: string;
  mnTagline: string;
  origin: string;
  palette: {
    bg: string;
    accent: string;
    ink: string;
  };
  heroImage: string;
  subCategories: BrandSubCategory[];
  totalCount: number;
  inStockCount: number;
}

export interface MarvisFlavorInfo {
  key: string;
  name: string;
  mnNote: string;
  color: string;
  count: number;
  totalCount?: number;
  isAvailable?: boolean;
  primaryProductId: number;
  thumbnail: string;
  minPrice: number;
}

export interface ArticleItem {
  id: number;
  title: string;
  summary: string;
  body: string;
  image: string;
  publishedAt: string;
  sourceUrl: string;
  socialUrl: string;
  isArchivedPromo?: boolean;
  categoryLabel?: string;
}

export interface BannerItem {
  id: number;
  title: string;
  description: string;
  image: string;
  url: string;
}

export interface CatalogData {
  generatedAt: string;
  source: string;
  shop: {
    id: number;
    name: string;
    phone: string;
    email: string;
    address: string;
    facebook: string;
    instagram: string;
    logo: string;
    about: string;
    hasQpay: boolean;
    rawDeliveryOptions: Array<{
      id: number;
      delivery_title: string;
      delivery_price: string;
      delivery_price_limit: string;
      delivery_description: string;
    }>;
  };
  stats: {
    totalProducts: number;
    inStockProducts: number;
    soldOutProducts: number;
    onSaleProducts: number;
    availableFlavorCount: number;
    articleCount: number;
  };
  brands: BrandInfo[];
  availableFlavors: MarvisFlavorInfo[];
  collectionFlavors?: MarvisFlavorInfo[];
  articles: ArticleItem[];
  banners: BannerItem[];
  products: Product[];
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  compareAtPrice: number | null;
  image: string;
  quantity: number;
  sku: string;
  brandName: string;
  brandSlug: BrandSlug;
}

export interface OrderEBarimtInfo {
  recipientType: EBarimtRecipientType;
  organizationTin?: string;
  organizationName?: string;
  vatAmount: number;
  netAmount: number;
  receiptStatus: "pending_posapi" | "issued_sandbox" | "issued";
  ddtd?: string;
}

export interface OrderQPayInfo {
  invoiceId?: string;
  mode: "pending_config" | "sandbox" | "live";
  qrText?: string;
  qrImage?: string;
  urls?: Array<{ name: string; description: string; logo: string; link: string }>;
  paid: boolean;
}

export interface LocalOrder {
  orderNumber: string;
  createdAt: string;
  status: OrderStatusKey;
  statusHistory: Array<{
    status: OrderStatusKey;
    timestamp: string;
    note: string;
  }>;
  paymentMethod: PaymentMethodKey;
  qpay?: OrderQPayInfo;
  ebarimt: OrderEBarimtInfo;
  deliveryZoneId: string;
  deliveryZoneName: string;
  deliveryFee: number;
  subtotal: number;
  total: number;
  items: CartItem[];
  customer: {
    name: string;
    phone: string;
    email?: string;
    district: string;
    address: string;
    notes?: string;
  };
}
