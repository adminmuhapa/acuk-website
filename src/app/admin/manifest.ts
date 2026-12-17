import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ACUK Collection Admin",
    short_name: "ACUK Collection Admin",
    description:
      "Panel admin ACUK Collection — kelola konten website, order, invoice, kwitansi, dan pemasukan manual.",
    start_url: "/admin",
    scope: "/admin",
    display: "standalone",
    background_color: "#fbf7f9",
    theme_color: "#862543",
    lang: "id",
    id: "/admin",
    icons: [
      {
        src: "/admin-icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/admin-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/admin-icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
