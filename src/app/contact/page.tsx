"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import { defaultSettings } from "@/lib/data";

function InstagramIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactPage() {
  const s = defaultSettings;
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || s.whatsapp;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Halo ACUK, saya ${name || "-"} (${phone || "-"}).\n\n${message || "Saya ingin konsultasi pesanan."}`;
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <PublicShell>
      <section className="section-pad bg-[#f5f1f8]">
        <div className="container-shell">
          <p className="eyebrow">Contact</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#2b2433]">
            Mari mulai <span className="italic text-[#6d4f82]">percakapan.</span>
          </h1>
          <p className="mt-5 text-[#6e6475] max-w-xl leading-7">
            Punya ide busana atau ingin konsultasi? Hubungi ACUK lewat WhatsApp atau kirim pesan di sini.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display text-3xl text-[#2b2433]">Informasi Kontak</h2>
            <p className="mt-4 text-[#6e6475] leading-7 max-w-md">
              Respon lebih cepat melalui WhatsApp. Jangan ragu untuk tanya dulu — konsultasi gratis.
            </p>

            <div className="mt-8 space-y-5">
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center shrink-0"><Phone size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#2b2433]">WhatsApp</p>
                  <p className="text-sm text-[#6e6475] group-hover:text-[#6d4f82]">+{wa}</p>
                </div>
              </a>
              <a href={`mailto:${s.email}`} className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center shrink-0"><Mail size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#2b2433]">Email</p>
                  <p className="text-sm text-[#6e6475] group-hover:text-[#6d4f82]">{s.email}</p>
                </div>
              </a>
              <a href={`https://instagram.com/${s.instagram.replace("@","")}`} target="_blank" rel="noreferrer" className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center shrink-0"><InstagramIcon size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#2b2433]">Instagram</p>
                  <p className="text-sm text-[#6e6475] group-hover:text-[#6d4f82]">{s.instagram}</p>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center shrink-0"><MapPin size={18} /></div>
                <div>
                  <p className="text-sm font-semibold text-[#2b2433]">Lokasi</p>
                  <p className="text-sm text-[#6e6475]">{s.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-[#f8f6fa] border border-[#e7e1ec] rounded-[4px]">
              <p className="font-display text-xl text-[#2b2433]">Jam respons</p>
              <p className="text-sm text-[#6e6475] mt-2 leading-7">Senin – Sabtu, 09.00 – 17.00 WIB. Pesan di luar jam kerja akan dibalas secepatnya.</p>
            </div>
          </div>

          <div className="card p-7 md:p-9">
            <h2 className="font-display text-3xl text-[#2b2433]">Kirim Pesan</h2>
            <p className="mt-2 text-sm text-[#6e6475]">Form ini akan langsung meneruskan pesanmu ke WhatsApp ACUK.</p>
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label className="label">Nama</label>
                <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kamu" required />
              </div>
              <div>
                <label className="label">No. WhatsApp / HP</label>
                <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="08xxxxxxxxxx" />
              </div>
              <div>
                <label className="label">Pesan / Kebutuhan</label>
                <textarea className="input min-h-[140px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ceritakan busana yang kamu inginkan..." required />
              </div>
              <button type="submit" className="btn-primary w-full justify-center">
                Kirim via WhatsApp <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
