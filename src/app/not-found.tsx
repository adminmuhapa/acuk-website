import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { getSettings, getSiteContent } from "@/lib/content";
import { fillTemplate, type ContentKey } from "@/lib/site-content";

export default async function NotFound() {
  const [settings, content] = await Promise.all([getSettings(), getSiteContent()]);
  const brand = settings.brand || "ACUK";
  const t = (key: ContentKey) => fillTemplate(content[key], { brand });
  return (
    <main className="min-h-[100dvh] bg-[#f9f3f5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg text-center">
        <Link href="/" className="inline-flex flex-col items-center gap-3 mb-6">
          <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-[0_22px_45px_-22px_rgba(134,37,67,0.45)] border border-[#f3e8ed] flex items-center justify-center">
            <Image src="/logo.png" alt={`Logo ${brand}`} width={48} height={49} className="h-10 sm:h-12 w-auto" />
          </span>
          <span className="font-display text-2xl sm:text-3xl tracking-[0.1em] text-[#29272c] font-semibold break-words max-w-full">
            {brand}<span className="text-[#862543]">.</span>
          </span>
        </Link>
        <div className="card p-7 sm:p-10">
          <p className="font-display text-6xl sm:text-7xl text-[#862543] leading-none">404</p>
          <h1 className="font-display text-2xl sm:text-3xl text-[#29272c] mt-4">{t("notFound.title")}</h1>
          <p className="mt-3 text-sm sm:text-base text-[#6a6368] leading-7">
            {t("notFound.desc")}
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/" className="btn-primary justify-center">
              <Home size={16} /> {t("notFound.homeCta")}
            </Link>
            <Link href="/portfolio" className="btn-outline justify-center">
              {t("notFound.portfolioCta")} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
