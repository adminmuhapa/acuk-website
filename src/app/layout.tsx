import type { Metadata } from "next";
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

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK";
  const description =
    settings.about_short ||
    `${brand} adalah fashion designer yang menghadirkan karya busana custom, elegan, dan penuh karakter. Layanan desain, jahit, dan konsultasi fashion.`;
  return {
    title: {
      default: `${brand} — Custom Fashion & Tailoring`,
      template: `%s | ${brand}`,
    },
    description,
    keywords: ["fashion designer", "custom dress", "tailoring", "busana", "jahit", brand],
    openGraph: {
      title: `${brand} — Custom Fashion & Tailoring`,
      description: settings.tagline || "Karya busana custom yang elegan dan penuh karakter.",
      type: "website",
      locale: "id_ID",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
