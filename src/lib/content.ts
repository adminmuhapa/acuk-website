import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  portfolioItems as demoPortfolio,
  galleryItems as demoGallery,
  fashionShows as demoShows,
  services as demoServices,
  defaultSettings,
} from "./data";
import type { PortfolioItem, GalleryItem, FashionShow, Service, SiteSettings } from "./types";
import { mergeContent, siteContentDefaults, SITE_CONTENT_ID, type SiteContent } from "./site-content";

export function supabaseConfigured() {
  return !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

const str = (v: unknown) => (v == null ? "" : String(v));
const day = (v: unknown) => (v == null ? "" : String(v).slice(0, 10));

function sb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function getPortfolio(): Promise<PortfolioItem[]> {
  if (!supabaseConfigured()) return demoPortfolio;
  try {
    const client = sb();
    const { data, error } = await client.from("portfolio").select("*").order("created_at", { ascending: false });
    if (error || !data) return demoPortfolio;
    return data.map((r) => ({
      id: str(r.id), name: str(r.name), category: str(r.category), description: str(r.description),
      image_url: str(r.image_url), year: str(r.year), featured: !!r.featured,
    }));
  } catch {
    return demoPortfolio;
  }
}

export async function getGallery(): Promise<GalleryItem[]> {
  if (!supabaseConfigured()) return demoGallery;
  try {
    const client = sb();
    const { data, error } = await client.from("gallery").select("*").order("created_at", { ascending: false });
    if (error || !data) return demoGallery;
    return data.map((r) => ({ id: str(r.id), title: str(r.title), category: str(r.category), image_url: str(r.image_url) }));
  } catch {
    return demoGallery;
  }
}

export async function getFashionShows(): Promise<FashionShow[]> {
  if (!supabaseConfigured()) return demoShows;
  try {
    const client = sb();
    const { data, error } = await client.from("fashion_shows").select("*").order("date", { ascending: false });
    if (error || !data) return demoShows;
    return data.map((r) => ({
      id: str(r.id), title: str(r.title), event: str(r.event), location: str(r.location), date: day(r.date),
      description: str(r.description), image_url: str(r.image_url),
    }));
  } catch {
    return demoShows;
  }
}

export async function getServices(): Promise<Service[]> {
  if (!supabaseConfigured()) return demoServices;
  try {
    const client = sb();
    const { data, error } = await client.from("services").select("*").order("sort_order", { ascending: true });
    if (error || !data) return demoServices;
    return data.map((r) => ({
      id: str(r.id), name: str(r.name), description: str(r.description), price_note: str(r.price_note), icon: str(r.icon) || "sparkles",
    }));
  } catch {
    return demoServices;
  }
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  if (!supabaseConfigured()) return defaultSettings;
  try {
    const client = sb();
    const { data, error } = await client.from("site_settings").select("*").eq("id", "default").maybeSingle();
    if (error || !data) return defaultSettings;
    return {
      brand: str(data.brand).trim() || "ACUK",
      tagline: str(data.tagline) || defaultSettings.tagline,
      whatsapp: str(data.whatsapp) || defaultSettings.whatsapp,
      email: str(data.email) || defaultSettings.email,
      instagram: str(data.instagram) || defaultSettings.instagram,
      address: str(data.address) || defaultSettings.address,
      about_short: str(data.about_short) || defaultSettings.about_short,
      about_story: str(data.about_story) || defaultSettings.about_story,
    };
  } catch {
    return defaultSettings;
  }
});

/**
 * Semua teks website publik, diambil dari baris site_settings id "site-content"
 * (JSON disimpan di kolom about_story). Bila belum ada, pakai default.
 */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (!supabaseConfigured()) return { ...siteContentDefaults } as SiteContent;
  try {
    const client = sb();
    const { data, error } = await client
      .from("site_settings")
      .select("about_story")
      .eq("id", SITE_CONTENT_ID)
      .maybeSingle();
    if (error || !data) return { ...siteContentDefaults } as SiteContent;
    const raw = str(data.about_story);
    if (!raw) return { ...siteContentDefaults } as SiteContent;
    return mergeContent(JSON.parse(raw));
  } catch {
    return { ...siteContentDefaults } as SiteContent;
  }
});
