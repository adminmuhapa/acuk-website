"use client";

import { useSyncExternalStore } from "react";
import { hasSupabase, createClient } from "./supabase/client";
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
  payments as seedPayments,
  defaultSettings,
} from "./data";
import type {
  PortfolioItem, GalleryItem, FashionShow, Service, Customer,
  Order, OrderProgress, Invoice, Receipt, Payment, SiteSettings,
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
  payments: Payment[];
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
    payments: seedPayments,
    settings: defaultSettings,
  };
}

const serverSeed: Store = seed();
let store: Store = serverSeed;
let initialized = false;
let hydrated = false;
let hydrating: Promise<void> | null = null;

const listeners = new Set<() => void>();

function emit() {
  if (typeof window !== "undefined") {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* ignore */ }
  }
  listeners.forEach((l) => l());
}

function loadLocal(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...seed(), ...JSON.parse(raw) };
    localStorage.setItem(KEY, JSON.stringify(serverSeed));
  } catch { /* ignore */ }
  return seed();
}

export function getStore(): Store {
  if (typeof window !== "undefined" && !initialized) {
    initialized = true;
    store = loadLocal();
  }
  return store;
}

export function setStore(partial: Partial<Store>) {
  const prev = getStore();
  store = { ...prev, ...partial };
  emit();
  if (hasSupabase()) void pushChanges(prev, partial);
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useStore<T>(selector: (s: Store) => T): T {
  return useSyncExternalStore(subscribe, () => selector(getStore()), () => selector(serverSeed));
}

export function uid(prefix: string) {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 11)}`;
}

/* =========================
   SUPABASE MAPPERS
========================= */
const str = (v: unknown) => (v == null ? "" : String(v));
const num = (v: unknown) => (v == null || v === "" ? 0 : Number(v));
const day = (v: unknown) => (v == null ? "" : String(v).slice(0, 10));

function mapPortfolio(r: Record<string, unknown>): PortfolioItem {
  return { id: str(r.id), name: str(r.name), category: str(r.category), description: str(r.description), image_url: str(r.image_url), year: str(r.year), featured: !!r.featured };
}
function mapGallery(r: Record<string, unknown>): GalleryItem {
  return { id: str(r.id), title: str(r.title), category: str(r.category), image_url: str(r.image_url) };
}
function mapShow(r: Record<string, unknown>): FashionShow {
  return { id: str(r.id), title: str(r.title), event: str(r.event), location: str(r.location), date: day(r.date), description: str(r.description), image_url: str(r.image_url) };
}
function mapService(r: Record<string, unknown>): Service {
  return { id: str(r.id), name: str(r.name), description: str(r.description), price_note: str(r.price_note), icon: str(r.icon) || "sparkles" };
}
function mapCustomer(r: Record<string, unknown>): Customer {
  return { id: str(r.id), name: str(r.name), phone: str(r.phone), email: str(r.email), address: str(r.address), notes: str(r.notes), created_at: day(r.created_at) };
}
function mapOrder(r: Record<string, unknown>): Order {
  return {
    id: str(r.id), order_code: str(r.order_code), customer_name: str(r.customer_name), customer_phone: str(r.customer_phone),
    service: str(r.service), description: str(r.description), status: r.status as Order["status"],
    progress: num(r.progress), total: num(r.total), paid: num(r.paid),
    estimated_done: day(r.estimated_done), created_at: day(r.created_at),
  };
}
function mapProgress(r: Record<string, unknown>): OrderProgress {
  return { id: str(r.id), order_code: str(r.order_code), status: r.status as OrderProgress["status"], note: str(r.note), created_at: str(r.created_at) };
}
function mapInvoice(r: Record<string, unknown>): Invoice {
  const items = Array.isArray(r.items) ? r.items : [];
  return {
    id: str(r.id), invoice_no: str(r.invoice_no), order_code: str(r.order_code), customer_name: str(r.customer_name), customer_phone: str(r.customer_phone),
    items: items.map((it: Record<string, unknown>) => ({ name: str(it.name), qty: num(it.qty), price: num(it.price) })),
    total: num(r.total), paid: num(r.paid), status: (r.status as Invoice["status"]) || "Belum Lunas",
    issued_at: day(r.issued_at), due_at: day(r.due_at), notes: str(r.notes),
  };
}
function mapReceipt(r: Record<string, unknown>): Receipt {
  return {
    id: str(r.id), receipt_no: str(r.receipt_no), invoice_no: str(r.invoice_no), order_code: str(r.order_code), customer_name: str(r.customer_name),
    amount: num(r.amount), method: str(r.method), paid_at: day(r.paid_at), notes: str(r.notes),
  };
}
function mapPayment(r: Record<string, unknown>): Payment {
  return {
    id: str(r.id), order_code: str(r.order_code), amount: num(r.amount),
    method: str(r.method) || "Tunai", paid_at: day(r.paid_at), notes: str(r.notes),
  };
}
function mapSettings(r: Record<string, unknown>): SiteSettings {
  return {
    brand: str(r.brand) || "ACUK", tagline: str(r.tagline), whatsapp: str(r.whatsapp), email: str(r.email),
    instagram: str(r.instagram), address: str(r.address), about_short: str(r.about_short), about_story: str(r.about_story),
  };
}

/* =========================
   HYDRATE FROM SUPABASE
========================= */
export function hydrateFromSupabase(force = false): Promise<void> {
  if (!hasSupabase()) return Promise.resolve();
  if (hydrated && !force) return Promise.resolve();
  if (hydrating) return hydrating;
  hydrating = (async () => {
    try {
      const sb = createClient();
      const [portfolio, gallery, fashionShows, services, customers, orders, orderProgress, invoices, receipts, payments, settings] = await Promise.all([
        sb.from("portfolio").select("*").order("created_at", { ascending: false }),
        sb.from("gallery").select("*").order("created_at", { ascending: false }),
        sb.from("fashion_shows").select("*").order("date", { ascending: false }),
        sb.from("services").select("*").order("sort_order", { ascending: true }),
        sb.from("customers").select("*").order("created_at", { ascending: false }),
        sb.from("orders").select("*").order("created_at", { ascending: false }),
        sb.from("order_progress").select("*").order("created_at", { ascending: false }),
        sb.from("invoices").select("*").order("created_at", { ascending: false }),
        sb.from("receipts").select("*").order("created_at", { ascending: false }),
        sb.from("payments").select("*").order("paid_at", { ascending: false }),
        sb.from("site_settings").select("*").eq("id", "default").maybeSingle(),
      ]);

      const next: Store = { ...store };
      if (!portfolio.error && portfolio.data) next.portfolio = portfolio.data.map((r) => mapPortfolio(r as Record<string, unknown>));
      if (!gallery.error && gallery.data) next.gallery = gallery.data.map((r) => mapGallery(r as Record<string, unknown>));
      if (!fashionShows.error && fashionShows.data) next.fashionShows = fashionShows.data.map((r) => mapShow(r as Record<string, unknown>));
      if (!services.error && services.data) next.services = services.data.map((r) => mapService(r as Record<string, unknown>));
      if (!customers.error && customers.data) next.customers = customers.data.map((r) => mapCustomer(r as Record<string, unknown>));
      if (!orders.error && orders.data) next.orders = orders.data.map((r) => mapOrder(r as Record<string, unknown>));
      if (!orderProgress.error && orderProgress.data) next.orderProgress = orderProgress.data.map((r) => mapProgress(r as Record<string, unknown>));
      if (!invoices.error && invoices.data) next.invoices = invoices.data.map((r) => mapInvoice(r as Record<string, unknown>));
      if (!receipts.error && receipts.data) next.receipts = receipts.data.map((r) => mapReceipt(r as Record<string, unknown>));
      if (!payments.error && payments.data) next.payments = payments.data.map((r) => mapPayment(r as Record<string, unknown>));
      if (!settings.error && settings.data) next.settings = mapSettings(settings.data as Record<string, unknown>);

      store = next;
      hydrated = true;
      emit();
    } catch (e) {
      console.error("Gagal memuat data Supabase:", e);
    } finally {
      hydrating = null;
    }
  })();
  return hydrating;
}

/* =========================
   PUSH CHANGES TO SUPABASE
========================= */
type ArrayKey = Exclude<keyof Store, "settings">;

const TABLES: Record<ArrayKey, string> = {
  portfolio: "portfolio",
  gallery: "gallery",
  fashionShows: "fashion_shows",
  services: "services",
  customers: "customers",
  orders: "orders",
  orderProgress: "order_progress",
  invoices: "invoices",
  receipts: "receipts",
  payments: "payments",
};

const DATE_FIELDS: Record<string, string[]> = {
  fashion_shows: ["date"],
  customers: ["created_at"],
  orders: ["estimated_done", "created_at"],
  order_progress: ["created_at"],
  invoices: ["issued_at", "due_at"],
  receipts: ["paid_at"],
  payments: ["paid_at"],
};

function prepareRow(table: string, row: Record<string, unknown>) {
  const out: Record<string, unknown> = { ...row };
  for (const f of DATE_FIELDS[table] || []) {
    out[f] = out[f] ? out[f] : null;
  }
  return out;
}

async function pushChanges(prev: Store, partial: Partial<Store>) {
  try {
    const sb = createClient();
    for (const key of Object.keys(partial) as (keyof Store)[]) {
      if (key === "settings") {
        const row = { id: "default", ...partial.settings! };
        const { error } = await sb.from("site_settings").upsert(row, { onConflict: "id" });
        if (error) throw error;
        continue;
      }
      const arrayKey = key as ArrayKey;
      const table = TABLES[arrayKey];
      const prevList = (prev[arrayKey] as { id: string }[]) || [];
      const nextList = (partial[arrayKey] as { id: string }[]) || [];
      const prevMap = new Map(prevList.map((x) => [x.id, x]));
      const nextIds = new Set(nextList.map((x) => x.id));
      const changed = nextList.filter((x) => {
        const p = prevMap.get(x.id);
        return !p || JSON.stringify(p) !== JSON.stringify(x);
      });
      const removed = prevList.filter((x) => !nextIds.has(x.id)).map((x) => x.id);
      if (changed.length) {
        const { error } = await sb.from(table).upsert(changed.map((r) => prepareRow(table, r as unknown as Record<string, unknown>)), { onConflict: "id" });
        if (error) throw error;
      }
      if (removed.length) {
        const { error } = await sb.from(table).delete().in("id", removed);
        if (error) throw error;
      }
    }
  } catch (e) {
    console.error("Gagal menyimpan ke Supabase:", e);
  }
}

export function resetStore() {
  if (hasSupabase()) {
    void hydrateFromSupabase(true);
    return;
  }
  store = seed();
  emit();
}
