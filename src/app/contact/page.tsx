import { Mail, MapPin, Phone } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import ContactForm from "@/components/ContactForm";
import { getSettings } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hubungi ACUK untuk konsultasi busana custom, pemesanan, dan pertanyaan lainnya.",
};

function InstagramIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default async function ContactPage() {
  const s = await getSettings();
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || s.whatsapp;
  return (
    <PublicShell>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <p className="eyebrow">Contact</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#29272c]">
            Mari mulai <span className="italic text-[#862543]">percakapan.</span>
          </h1>
          <p className="mt-5 text-[#6a6368] max-w-xl leading-7">
            Punya ide busana atau ingin konsultasi? Hubungi ACUK lewat WhatsApp atau kirim pesan di sini.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display text-3xl text-[#29272c]">Informasi Kontak</h2>
            <p className="mt-4 text-[#6a6368] leading-7 max-w-md">
              Respon lebih cepat melalui WhatsApp. Jangan ragu untuk tanya dulu — konsultasi gratis.
            </p>

            <div className="mt-8 space-y-5">
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><Phone size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#29272c]">WhatsApp</p>
                  <p className="text-sm text-[#6a6368] group-hover:text-[#862543]">+{wa}</p>
                </div>
              </a>
              <a href={`mailto:${s.email}`} className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><Mail size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#29272c]">Email</p>
                  <p className="text-sm text-[#6a6368] group-hover:text-[#862543]">{s.email}</p>
                </div>
              </a>
              <a href={`https://instagram.com/${s.instagram.replace("@", "")}`} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><InstagramIcon size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#29272c]">Instagram</p>
                  <p className="text-sm text-[#6a6368] group-hover:text-[#862543]">{s.instagram}</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><MapPin size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#29272c]">Lokasi</p>
                  <p className="text-sm text-[#6a6368]">{s.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-[#fbf7f9] border border-[#f1e4e9] rounded-[32px] shadow-[0_18px_40px_-26px_rgba(134,37,67,0.3)]">
              <p className="font-display text-xl text-[#29272c]">Jam respons</p>
              <p className="text-sm text-[#6a6368] mt-2 leading-7">Senin – Sabtu, 09.00 – 17.00 WIB. Pesan di luar jam kerja akan dibalas secepatnya.</p>
            </div>
          </div>

          <ContactForm wa={wa} />
        </div>
      </section>
    </PublicShell>
  );
}
