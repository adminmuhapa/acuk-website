import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { getSettings } from "@/lib/content";
import SiteWatermark from "@/components/SiteWatermark";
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

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://acuk-website.vercel.app").replace(/\/$/, "");

export const viewport: Viewport = {
  themeColor: "#862543",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK";
  const description =
    settings.about_short ||
    `${brand} adalah fashion designer yang menghadirkan karya busana custom, elegan, dan penuh karakter. Layanan desain, jahit, dan konsultasi fashion.`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${brand} — Custom Fashion & Tailoring`,
      template: `%s | ${brand}`,
    },
    description,
    keywords: ["fashion designer", "custom dress", "tailoring", "busana", "jahit", brand],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: "/",
      siteName: brand,
      title: `${brand} — Custom Fashion & Tailoring`,
      description: settings.tagline || "Karya busana custom yang elegan dan penuh karakter.",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${brand} — Custom Fashion & Tailoring`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand} — Custom Fashion & Tailoring`,
      description: settings.tagline || "Karya busana custom yang elegan dan penuh karakter.",
      images: ["/og-image.png"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK";
  const instagramUrl = settings.instagram
    ? `https://instagram.com/${settings.instagram.replace("@", "")}`
    : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: brand,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/logo.png`,
    description: settings.about_short || settings.tagline,
    slogan: settings.tagline,
    email: settings.email || undefined,
    telephone: settings.whatsapp ? `+${settings.whatsapp}` : undefined,
    address: settings.address || undefined,
    sameAs: instagramUrl ? [instagramUrl] : undefined,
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <SiteWatermark />
      </body>
    </html>
  );
}
