import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { defaultSettings } from "@/lib/data";

function InstagramIcon({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const s = defaultSettings;
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || s.whatsapp;
  return (
    <footer className="bg-[#2b2433] text-[#f0ecf3] mt-auto">
      <div className="container-shell py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="font-display text-3xl tracking-[0.18em] text-white">
            ACUK<span className="text-[#8e74a3]">.</span>
          </div>
          <p className="mt-4 text-sm leading-7 text-[#d8d1de] max-w-xs">
            {s.tagline}. Busana custom yang dibuat dengan detail, rasa, dan keanggunan.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#cfc2da] font-semibold mb-4">Menu</p>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
            <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
            <Link href="/services" className="hover:text-white transition-colors">Services</Link>
            <Link href="/track" className="hover:text-white transition-colors">Lacak Pesanan</Link>
          </div>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#cfc2da] font-semibold mb-4">Layanan</p>
          <div className="flex flex-col gap-3 text-sm text-[#d8d1de]">
            <span>Custom Design</span>
            <span>Tailoring / Jahit</span>
            <span>Kebaya & Busana Tradisional</span>
            <span>Bridal & Party Dress</span>
          </div>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#cfc2da] font-semibold mb-4">Kontak</p>
          <div className="flex flex-col gap-3 text-sm text-[#d8d1de]">
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white">
              <Phone size={15} className="text-[#8e74a3]" /> +{wa}
            </a>
            <a href={`mailto:${s.email}`} className="flex items-center gap-3 hover:text-white">
              <Mail size={15} className="text-[#8e74a3]" /> {s.email}
            </a>
            <a href={`https://instagram.com/${s.instagram.replace("@", "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white">
              <InstagramIcon size={15} className="text-[#8e74a3]" /> {s.instagram}
            </a>
            <div className="flex items-center gap-3">
              <MapPin size={15} className="text-[#8e74a3]" /> {s.address}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[#4a4152]">
        <div className="container-shell py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#cfc8d6]">
          <p>© {new Date().getFullYear()} ACUK. All rights reserved.</p>
          <Link href="/admin/login" className="hover:text-white transition-colors">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
