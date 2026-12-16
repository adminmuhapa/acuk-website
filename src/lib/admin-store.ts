"use client";

import { useSyncExternalStore } from "react";
import {
  portfolioItems as seedPortfolio,
  galleryItems as seedGallery,
  fashionShows as seedShows,
  services as seedServices,
  customers as seedCustomers,
  orders as seedOrders,
  orderProgress as seedProgress,
  invoices as seedInvoices,
  receipts as seedReceipts,
  defaultSettings,
} from "./data";
import type {
  PortfolioItem, GalleryItem, FashionShow, Service, Customer,
  Order, OrderProgress, Invoice, Receipt, SiteSettings,
} from "./types";

export type Store = {
  portfolio: PortfolioItem[];
  gallery: GalleryItem[];
  fashionShows: FashionShow[];
  services: Service[];
  customers: Customer[];
  orders: Order[];
  orderProgress: OrderProgress[];
  invoices: Invoice[];
  receipts: Receipt[];
  settings: SiteSettings;
};

const KEY = "acuk_admin_store_v1";

function seed(): Store {
  return {
    portfolio: seedPortfolio,
    gallery: seedGallery,
    fashionShows: seedShows,
    services: seedServices,
    customers: seedCustomers,
    orders: seedOrders,
    orderProgress: seedProgress,
    invoices: seedInvoices,
    receipts: seedReceipts,
    settings: defaultSettings,
  };
}

function load(): Store {
  if (typeof window === "undefined") return seed();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const s = seed();
      localStorage.setItem(KEY, JSON.stringify(s));
      return s;
    }
    return { ...seed(), ...JSON.parse(raw) };
  } catch {
    return seed();
  }
}

let store: Store = seed();
const listeners = new Set<() => void>();

function emit() {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(store));
  listeners.forEach((l) => l());
}

export function getStore() {
  if (typeof window !== "undefined") {
    // lazy hydrate once
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try { store = { ...seed(), ...JSON.parse(raw) }; } catch { /* ignore */ }
    } else {
      store = seed();
      localStorage.setItem(KEY, JSON.stringify(store));
    }
  }
  return store;
}

export function setStore(partial: Partial<Store>) {
  store = { ...getStore(), ...partial };
  emit();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStore<T>(selector: (s: Store) => T): T {
  return useSyncExternalStore(subscribe, () => selector(getStore()), () => selector(seed()));
}

export function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function resetStore() {
  store = seed();
  emit();
}
