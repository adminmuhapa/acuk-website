import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { fillTemplate, type SiteContent } from "@/lib/site-content";

function InstagramIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer({ settings, content }: { settings: SiteSettings; content: SiteContent }) {
  const s = settings;
  const brand = s.brand || "ACUK";
  const wa = s.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const year = new Date().getFullYear();
  const t = (key: keyof SiteContent) => fillTemplate(content[key], { brand, year });
  const tagline = (s.tagline || "").trim().replace(/\.+$/, "");
  return (
    <footer className="mt-auto px-3 pb-3 md:px-5 md:pb-5">
      <div className="bg-[#29272c] text-[#f4eff1] rounded-[36px] md:rounded-[48px] overflow-hidden relative">
        <div
          className="absolute inset-0 opacity-25 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 12% 15%, #862543 0, transparent 38%), radial-gradient(circle at 88% 10%, #a77bce 0, transparent 32%)" }}
        />
        <div className="container-shell py-11 sm:py-14 md:py-16 grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-2 lg:grid-cols-4 lg:gap-10 relative">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg shadow-black/20 shrink-0">
                <Image src="/logo.png" alt={`Logo ${brand}`} width={34} height={35} className="w-8 h-auto" />
              </span>
              <div className="font-display text-2xl sm:text-3xl tracking-[0.12em] sm:tracking-[0.18em] text-white min-w-0 break-words">
                {brand}<span className="text-[#c9829b]">.</span>
              </div>
            </div>
            <p className="mt-5 text-sm leading-7 text-[#ded7da] max-w-xs">
              {tagline ? `${tagline}. ` : ""}{t("footer.taglineDesc")}
            </p>
          </div>

          <div>
            <p className="eyebrow !bg-white/10 !border-white/15 !text-[#f0d9e1] mb-5">{t("footer.menuTitle")}</p>
            <div className="flex flex-col gap-1.5 text-sm">
              <Link href="/about" className="w-fit px-3.5 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">{t("nav.about")}</Link>
              <Link href="/portfolio" className="w-fit px-3.5 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">{t("nav.portfolio")}</Link>
              <Link href="/gallery" className="w-fit px-3.5 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">{t("nav.gallery")}</Link>
              <Link href="/services" className="w-fit px-3.5 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">{t("nav.services")}</Link>
              <Link href="/track" className="w-fit px-3.5 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">{t("nav.track")}</Link>
            </div>
          </div>

          <div>
            <p className="eyebrow !bg-white/10 !border-white/15 !text-[#f0d9e1] mb-5">{t("footer.servicesTitle")}</p>
            <div className="flex flex-col gap-2 text-sm text-[#ded7da]">
              <span>{t("footer.service1")}</span>
              <span>{t("footer.service2")}</span>
              <span>{t("footer.service3")}</span>
              <span>{t("footer.service4")}</span>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <p className="eyebrow !bg-white/10 !border-white/15 !text-[#f0d9e1] mb-5">{t("footer.contactTitle")}</p>
            <div className="flex flex-col gap-3 text-sm text-[#ded7da]">
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0"><Phone size={14} className="text-[#e8c6d1]" /></span> +{wa}
              </a>
              <a href={`mailto:${s.email}`} className="flex items-center gap-3 hover:text-white transition-colors break-all">
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0"><Mail size={14} className="text-[#e8c6d1]" /></span> {s.email}
              </a>
              <a href={`https://instagram.com/${s.instagram.replace("@", "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0"><InstagramIcon size={14} className="text-[#e8c6d1]" /></span> {s.instagram}
              </a>
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0"><MapPin size={14} className="text-[#e8c6d1]" /></span> <span className="pt-1.5">{s.address}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/10">
          <div className="container-shell py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-xs text-[#d6cfd2]">
            <p>{t("footer.rights")}</p>
            <Link href="/admin/login" className="px-4 py-2 rounded-full hover:bg-white/10 hover:text-white transition-colors">{t("footer.adminLink")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
