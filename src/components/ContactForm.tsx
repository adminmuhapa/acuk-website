"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm({ wa, brand }: { wa: string; brand: string }) {
  const brandName = brand || "ACUK";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Halo ${brandName}, saya ${name || "-"} (${phone || "-"}).\n\n${message || "Saya ingin konsultasi pesanan."}`;
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <div className="card p-5 sm:p-7 md:p-9">
      <h2 className="font-display text-2xl sm:text-3xl text-[#29272c]">Kirim Pesan</h2>
      <p className="mt-2 text-sm text-[#6a6368]">Form ini akan langsung meneruskan pesanmu ke WhatsApp {brandName}.</p>
      <form onSubmit={handleSubmit} className="mt-6 sm:mt-7 space-y-4 sm:space-y-5">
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
  );
}
