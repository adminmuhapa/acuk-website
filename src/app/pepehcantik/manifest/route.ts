export const ADMIN_MANIFEST = {
  name: "ACUK Collection Admin",
  short_name: "ACUK Collection Admin",
  description:
    "Panel admin ACUK Collection — kelola konten website, order, invoice, kwitansi, dan pemasukan manual.",
  start_url: "/pepehcantik",
  scope: "/pepehcantik",
  display: "standalone",
  background_color: "#fbf7f9",
  theme_color: "#862543",
  lang: "id",
  id: "/pepehcantik",
  icons: [
    { src: "/pepehcantik-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "/pepehcantik-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "/pepehcantik-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
};

export async function GET() {
  return new Response(JSON.stringify(ADMIN_MANIFEST), {
    status: 200,
    headers: { "Content-Type": "application/manifest+json" },
  });
}
