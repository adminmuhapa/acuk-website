import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const href = `https://wa.me/${wa}?text=${encodeURIComponent("Halo ACUK, saya ingin konsultasi/pesan busana.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#862543] text-white flex items-center justify-center shadow-lg shadow-[#862543]/25 hover:scale-105 hover:bg-[#6b1d35] transition-all"
    >
      <MessageCircle size={24} />
    </a>
  );
}

