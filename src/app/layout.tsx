import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: {
    default: "ACUK — Custom Fashion & Tailoring",
    template: "%s | ACUK",
  },
  description:
    "ACUK adalah fashion designer yang menghadirkan karya busana custom, elegan, dan penuh karakter. Layanan desain, jahit, dan konsultasi fashion.",
  keywords: ["fashion designer", "custom dress", "tailoring", "busana", "jahit", "ACUK"],
  openGraph: {
    title: "ACUK — Custom Fashion & Tailoring",
    description: "Karya busana custom yang elegan dan penuh karakter.",
    type: "website",
    locale: "id_ID",
  },
};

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
