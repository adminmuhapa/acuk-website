import type { MetadataRoute } from "next";

async function getBrand(): Promise<string> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key) {
    try {
      const res = await fetch(`${url}/rest/v1/site_settings?id=eq.default&select=brand`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        next: { revalidate: 3600 },
      });
      if (res.ok) {
        const rows = (await res.json()) as { brand?: string }[];
        const brand = rows?.[0]?.brand?.trim();
        if (brand) return brand;
      }
    } catch {
      /* fallback below */
    }
  }
  return "ACUK COLLECTION";
}

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const brand = await getBrand();
  return {
    name: `${brand} — Custom Fashion & Tailoring`,
    short_name: brand,
    description: "Show Your Personality Your Fashion Choice. Busana custom elegan, berkarakter, dan dibuat khusus.",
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
