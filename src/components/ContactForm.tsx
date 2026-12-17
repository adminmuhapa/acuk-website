"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { fillTemplate, type ContentKey, type SiteContent } from "@/lib/site-content";

export default function ContactForm({
  wa,
  brand,
  content,
}: {
  wa: string;
  brand: string;
  content: SiteContent;
}) {
  const brandName = brand || "ACUK";
  const t = (key: ContentKey, vars: Record<string, string> = {}) =>
    fillTemplate(content[key], { brand: brandName, ...vars });
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = t("contact.formWaMessage", {
      name: name || "-",
      phone: phone || "-",
      message: message || "Saya ingin konsultasi pesanan.",
    });
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <div className="card p-5 sm:p-7 md:p-9">
      <h2 className="font-display text-2xl sm:text-3xl text-[#29272c]">{t("contact.formTitle")}</h2>
      <p className="mt-2 text-sm text-[#6a6368]">{t("contact.formDesc")}</p>
      <form onSubmit={handleSubmit} className="mt-6 sm:mt-7 space-y-4 sm:space-y-5">
        <div>
          <label className="label">{t("contact.formNameLabel")}</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("contact.formNamePlaceholder")} required />
        </div>
        <div>
          <label className="label">{t("contact.formPhoneLabel")}</label>
          <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t("contact.formPhonePlaceholder")} />
        </div>
        <div>
          <label className="label">{t("contact.formMessageLabel")}</label>
          <textarea className="input min-h-[140px] resize-y" value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t("contact.formMessagePlaceholder")} required />
        </div>
        <button type="submit" className="btn-primary w-full justify-center">
          {t("contact.formSubmit")} <Send size={15} />
        </button>
      </form>
    </div>
  );
}
