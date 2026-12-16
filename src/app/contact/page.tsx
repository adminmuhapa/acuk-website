import { Mail, MapPin, Phone } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import ContactForm from "@/components/ContactForm";
import { getSettings } from "@/lib/content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: "Contact",
    description: `Hubungi ${settings.brand} untuk konsultasi busana custom, pemesanan, dan pertanyaan lainnya.`,
  };
}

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
  const brand = s.brand || "ACUK";
  const wa = s.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  return (
    <PublicShell settings={s}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <p className="eyebrow">Contact</p>
          <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight mt-3 sm:mt-4 text-[#29272c]">
            Mari mulai <span className="italic text-[#862543]">percakapan.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#6a6368] max-w-xl leading-7">
            Punya ide busana atau ingin konsultasi? Hubungi {brand} lewat WhatsApp atau kirim pesan di sini.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-[#29272c]">Informasi Kontak</h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#6a6368] leading-7 max-w-md">
              Respon lebih cepat melalui WhatsApp. Jangan ragu untuk tanya dulu — konsultasi gratis.
            </p>

            <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="flex items-center gap-3.5 sm:gap-4 group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><Phone size={18} /></div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#29272c]">WhatsApp</p>
                  <p className="text-sm text-[#6a6368] group-hover:text-[#862543] break-all">+{wa}</p>
                </div>
              </a>
              <a href={`mailto:${s.email}`} className="flex items-center gap-3.5 sm:gap-4 group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><Mail size={18} /></div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#29272c]">Email</p>
                  <p className="text-sm text-[#6a6368] group-hover:text-[#862543] break-all">{s.email}</p>
                </div>
              </a>
              <a href={`https://instagram.com/${s.instagram.replace("@", "")}`} target="_blank" rel="noreferrer" className="flex items-center gap-3.5 sm:gap-4 group">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><InstagramIcon size={18} /></div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#29272c]">Instagram</p>
                  <p className="text-sm text-[#6a6368] group-hover:text-[#862543]">{s.instagram}</p>
                </div>
              </a>
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0"><MapPin size={18} /></div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#29272c]">Lokasi</p>
                  <p className="text-sm text-[#6a6368]">{s.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 p-5 sm:p-6 bg-[#fbf7f9] border border-[#f1e4e9] rounded-[28px] sm:rounded-[32px] shadow-[0_18px_40px_-26px_rgba(134,37,67,0.3)]">
              <p className="font-display text-lg sm:text-xl text-[#29272c]">Jam respons</p>
              <p className="text-sm text-[#6a6368] mt-1.5 sm:mt-2 leading-7">Senin – Sabtu, 09.00 – 17.00 WIB. Pesan di luar jam kerja akan dibalas secepatnya.</p>
            </div>
          </div>

          <ContactForm wa={wa} brand={brand} />
        </div>
      </section>
    </PublicShell>
  );
}
