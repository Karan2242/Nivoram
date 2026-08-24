'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

const StoreContext = createContext(null);

const LS = {
  cart: 'nivoram_cart',
  wishlist: 'nivoram_wishlist',
  currency: 'nivoram_currency',
  recent: 'nivoram_recent',
};

function load(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState([]); // [{slug, name, priceINR, qty}]
  const [wishlist, setWishlist] = useState([]); // [slug]
  const [recent, setRecent] = useState([]); // [slug]
  const [currency, setCurrencyState] = useState('INR');

  useEffect(() => {
    setCart(load(LS.cart, []));
    setWishlist(load(LS.wishlist, []));
    setRecent(load(LS.recent, []));
    setCurrencyState(load(LS.currency, 'INR'));
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) window.localStorage.setItem(LS.cart, JSON.stringify(cart)); }, [cart, hydrated]);
  useEffect(() => { if (hydrated) window.localStorage.setItem(LS.wishlist, JSON.stringify(wishlist)); }, [wishlist, hydrated]);
  useEffect(() => { if (hydrated) window.localStorage.setItem(LS.recent, JSON.stringify(recent)); }, [recent, hydrated]);
  useEffect(() => { if (hydrated) window.localStorage.setItem(LS.currency, JSON.stringify(currency)); }, [currency, hydrated]);

  const addToCart = useCallback((product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.slug === product.slug);
      if (existing) {
        return prev.map((i) => (i.slug === product.slug ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { slug: product.slug, name: product.name, priceINR: product.priceINR, qty }];
    });
  }, []);

  const removeFromCart = useCallback((slug) => setCart((prev) => prev.filter((i) => i.slug !== slug)), []);
  const updateQty = useCallback((slug, qty) => {
    setCart((prev) => prev.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, qty) } : i)));
  }, []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((slug) => {
    setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }, []);
  const isWished = useCallback((slug) => wishlist.includes(slug), [wishlist]);

  const addRecentlyViewed = useCallback((slug) => {
    setRecent((prev) => [slug, ...prev.filter((s) => s !== slug)].slice(0, 8));
  }, []);

  const setCurrency = useCallback((c) => setCurrencyState(c), []);

  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart]);
  const cartTotalINR = useMemo(() => cart.reduce((n, i) => n + i.priceINR * i.qty, 0), [cart]);

  const value = {
    hydrated, cart, wishlist, recent, currency,
    addToCart, removeFromCart, updateQty, clearCart,
    toggleWishlist, isWished, addRecentlyViewed, setCurrency,
    cartCount, cartTotalINR,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
