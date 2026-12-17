import { MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { fillTemplate, type SiteContent } from "@/lib/site-content";

export default function WhatsAppFloat({ settings, content }: { settings: SiteSettings; content: SiteContent }) {
  const brand = settings.brand || "ACUK";
  const wa = settings.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const message = fillTemplate(content["wa.floatMessage"], { brand });
  const href = `https://wa.me/${wa}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat WhatsApp ${brand}`}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#862543] text-white flex items-center justify-center shadow-lg shadow-[#862543]/30 hover:scale-105 hover:bg-[#6b1d35] transition-all"
    >
      <MessageCircle size={24} />
    </a>
  );
}
