import type { MetadataRoute } from "next";

async function getSiteInfo(): Promise<{ brand: string; tagline: string }> {
  const fallback = { brand: "ACUK COLLECTION", tagline: "Show Your Personality With Your Fashion Choice" };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key) {
    try {
      const res = await fetch(`${url}/rest/v1/site_settings?id=eq.default&select=brand,tagline`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        const rows = (await res.json()) as { brand?: string; tagline?: string }[];
        const brand = rows?.[0]?.brand?.trim();
        const tagline = rows?.[0]?.tagline?.trim();
        return { brand: brand || fallback.brand, tagline: tagline || fallback.tagline };
      }
    } catch {
      /* fallback below */
    }
  }
  return fallback;
}

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { brand, tagline } = await getSiteInfo();
  return {
    name: `${brand} — Custom Fashion & Tailoring`,
    short_name: brand,
    description: `${tagline}. Busana custom elegan, berkarakter, dan dibuat khusus.`,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7f9",
    theme_color: "#862543",
    lang: "id",
    icons: [
      {
        src: "/logo.png",
        sizes: "256x262",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
