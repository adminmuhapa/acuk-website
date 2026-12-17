import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { getSettings } from "@/lib/content";
import "./globals.css";

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.acukcollection.com").replace(/\/$/, "");

export const viewport: Viewport = {
  themeColor: "#862543",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK COLLECTION";
  const description =
    settings.about_short ||
    `${brand} (ACUK) adalah fashion designer Indonesia untuk busana custom, jahit baju, kebaya, gaun, dan konsultasi fashion. Melayani seluruh Indonesia.`;
  const titleDefault = `${brand} — Fashion Designer & Busana Custom Indonesia`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: titleDefault,
      template: `%s | ${brand}`,
    },
    description,
    applicationName: brand,
    keywords: [
      brand,
      "ACUK",
      "Acuk",
      "acuk",
      "ACUK Collection",
      "Acuk Collection",
      "acuk collection",
      "fashion designer Indonesia",
      "desainer busana Indonesia",
      "busana custom",
      "baju custom",
      "jahit baju",
      "jahit kebaya",
      "kebaya custom",
      "gaun custom",
      "gaun pengantin",
      "dress custom",
      "tailor Indonesia",
      "penjahit Indonesia",
      "custom fashion",
      "butik busana",
      "fashion designer",
      "custom dress",
      "tailoring",
    ],
    alternates: { canonical: "/" },
    category: "fashion",
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: SITE_URL,
      siteName: brand,
      title: titleDefault,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${brand} — Fashion Designer & Busana Custom Indonesia`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titleDefault,
      description,
      images: ["/og-image.png"],
    },
    icons: {
      icon: "/icon.png",
      shortcut: "/icon.png",
      apple: "/icon.png",
    },
    verification: {
      google: "JbNJedXdc62cyjlIjoCy2r4uRMBsKvJVk2uE9D1qFqA",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK COLLECTION";
  const instagramUrl = settings.instagram
    ? `https://instagram.com/${settings.instagram.replace("@", "")}`
    : undefined;
  const description = settings.about_short || `${brand} (ACUK) adalah fashion designer Indonesia untuk busana custom, jahit baju, kebaya, gaun, dan konsultasi fashion. Melayani seluruh Indonesia.`;
  const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: brand,
    alternateName: ["ACUK", "ACUK Collection", "Acuk Collection"],
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/logo.png`,
    description,
    slogan: settings.tagline || undefined,
    email: settings.email || undefined,
    telephone: settings.whatsapp ? `+${settings.whatsapp}` : undefined,
    address: settings.address
      ? { "@type": "PostalAddress", addressLocality: settings.address, addressCountry: "ID" }
      : { "@type": "PostalAddress", addressCountry: "ID" },
    areaServed: { "@type": "Country", name: "Indonesia" },
    sameAs: instagramUrl ? [instagramUrl] : undefined,
    priceRange: "$$",
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: brand,
    alternateName: "ACUK",
    url: SITE_URL,
    inLanguage: "id-ID",
    publisher: { "@id": `${SITE_URL}/#business` },
  };

  return (
    <html lang="id" suppressHydrationWarning className={`${display.variable} ${body.variable} h-full`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{if(localStorage.getItem("acuk_theme")==="full"){document.documentElement.setAttribute("data-theme","full");}}catch(e){}})();',
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
