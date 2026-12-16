import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890";
  const href = `https://wa.me/${wa}?text=${encodeURIComponent("Halo ACUK, saya ingin konsultasi/pesan busana.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#6d4f82] text-white flex items-center justify-center shadow-lg shadow-[#6d4f82]/25 hover:scale-105 hover:bg-[#5a3f6d] transition-all"
    >
      <MessageCircle size={24} />
    </a>
  );
}

