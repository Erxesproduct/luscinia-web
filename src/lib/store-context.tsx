"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, LocalOrder, OrderStatusKey, Product } from "./types";

interface StoreContextValue {
  cart: CartItem[];
  wishlist: number[];
  orders: LocalOrder[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQty: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number, productName?: string) => void;
  isWishlisted: (productId: number) => boolean;
  placeOrder: (payload: Omit<LocalOrder, "orderNumber" | "createdAt" | "status" | "statusHistory">) => LocalOrder;
  updateOrderStatus: (orderNumber: string, status: OrderStatusKey, note: string) => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "luscinia_cart_v1";
const WISHLIST_KEY = "luscinia_wishlist_v1";
const ORDERS_KEY = "luscinia_orders_v1";

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<LocalOrder[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setCart(safeRead<CartItem[]>(CART_KEY, []));
      setWishlist(safeRead<number[]>(WISHLIST_KEY, []));
      setOrders(safeRead<LocalOrder[]>(ORDERS_KEY, []));
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      if (!product.inStock) {
        showToast("Уучлаарай, энэ бүтээгдэхүүн одоогоор дууссан байна.");
        return;
      }
      const maxStock = product.hasInventory ? Math.max(1, product.stock) : 20;
      const safeQty = Math.max(1, Math.min(maxStock, quantity));

      setCart((prev) => {
        const idx = prev.findIndex((it) => it.productId === product.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(maxStock, updated[idx].quantity + safeQty),
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            compareAtPrice: product.compareAtPrice,
            image: product.thumbnail,
            quantity: safeQty,
            sku: product.sku,
            brandName: product.brandName,
            brandSlug: product.brandSlug,
          },
        ];
      });

      showToast(`Сагсанд нэмлээ: ${product.name}`);
      setQuickViewProduct(null);
      setIsCartOpen(true);
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: number, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((it) => it.productId !== productId);
      }
      return prev.map((it) =>
        it.productId === productId ? { ...it, quantity: Math.min(30, quantity) } : it
      );
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart((prev) => prev.filter((it) => it.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: number, productName?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast("Хадгалсан жагсаалтаас хаслаа");
          return prev.filter((id) => id !== productId);
        }
        showToast(productName ? `Хадгаллаа: ${productName}` : "Хадгалсан жагсаалтад нэмлээ");
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: number) => wishlist.includes(productId), [wishlist]);

  const placeOrder = useCallback(
    (payload: Omit<LocalOrder, "orderNumber" | "createdAt" | "status" | "statusHistory">): LocalOrder => {
      const randomNum = Math.floor(100000 + Math.random() * 900000);
      const nowIso = new Date().toISOString();
      const order: LocalOrder = {
        ...payload,
        orderNumber: `LS-${randomNum}`,
        createdAt: nowIso,
        status: "pending_payment",
        statusHistory: [
          {
            status: "pending_payment",
            timestamp: nowIso,
            note: "Захиалга бүртгэгдэж, төлбөр баталгаажуулалт хүлээгдэж байна.",
          },
        ],
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      showToast(`Захиалга #${order.orderNumber} бүртгэгдлээ`);
      return order;
    },
    [showToast]
  );

  const updateOrderStatus = useCallback((orderNumber: string, status: OrderStatusKey, note: string) => {
    const nowIso = new Date().toISOString();
    setOrders((prev) =>
      prev.map((o) =>
        o.orderNumber === orderNumber
          ? {
              ...o,
              status,
              statusHistory: [...o.statusHistory, { status, timestamp: nowIso, note }],
            }
          : o
      )
    );
  }, []);

  const cartCount = useMemo(() => cart.reduce((s, it) => s + it.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.quantity, 0), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toastMessage,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      openSearch: () => setIsSearchOpen(true),
      closeSearch: () => setIsSearchOpen(false),
      openQuickView: (p: Product) => setQuickViewProduct(p),
      closeQuickView: () => setQuickViewProduct(null),
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      updateOrderStatus,
      showToast,
    }),
    [
      cart,
      wishlist,
      orders,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      toastMessage,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      placeOrder,
      updateOrderStatus,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
