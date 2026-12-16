import { ArrowRight, Scissors, Sparkles, Heart, Ruler, MessageCircle, Flower2, CheckCircle2 } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import SectionHeading from "@/components/SectionHeading";
import { getServices, getSettings } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Layanan ACUK: custom design, tailoring, kebaya, bridal, alteration, dan konsultasi fashion.",
};

const iconMap: Record<string, React.ReactNode> = {
  sparkles: <Sparkles size={24} />,
  scissors: <Scissors size={24} />,
  flower: <Flower2 size={24} />,
  heart: <Heart size={24} />,
  ruler: <Ruler size={24} />,
  message: <MessageCircle size={24} />,
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || settings.whatsapp;
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent("Halo ACUK, saya ingin konsultasi layanan.")}`;

  return (
    <PublicShell>
      <section className="section-pad bg-[#f5f1f8]">
        <div className="container-shell max-w-3xl">
          <p className="eyebrow">Layanan</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#2b2433]">
            Layanan yang dibuat <span className="italic text-[#6d4f82]">untukmu.</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-[#6e6475] max-w-2xl">
            Apapun kebutuhan busanamu — dari desain custom, jahit, kebaya, hingga gaun spesial —
            ACUK siap membantu mewujudkannya dengan hasil yang rapi dan elegan.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid md:grid-cols-2 gap-7">
          {services.map((s) => (
            <div key={s.id} className="card p-8 md:p-9 flex gap-6 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center shrink-0">
                {iconMap[s.icon] || <Sparkles size={24} />}
              </div>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-[#2b2433]">{s.name}</h2>
                <p className="mt-3 text-sm leading-7 text-[#6e6475]">{s.description}</p>
                <p className="mt-5 inline-flex items-center gap-2 text-xs tracking-[0.08em] uppercase text-[#6d4f82] font-semibold">
                  <span className="w-5 h-px bg-[#cfc2da]" /> {s.price_note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-[#f8f6fa]">
        <div className="container-shell grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Cara Pemesanan"
              title="Mudah, personal, dan transparan."
              desc="Kamu bisa mulai hanya dengan chat WhatsApp. Ceritakan idemu, sisanya biar ACUK bantu."
            />
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary mt-10">
              Mulai konsultasi <ArrowRight size={16} />
            </a>
          </div>
          <div className="space-y-5">
            {[
              "Hubungi ACUK via WhatsApp dan ceritakan kebutuhanmu.",
              "Konsultasi desain, bahan, dan estimasi biaya.",
              "Pengukuran dan konfirmasi detail pesanan.",
              "Proses pengerjaan dengan update progres yang bisa dilacak.",
              "Fitting, pelunasan, dan pesanan siap diserahkan.",
            ].map((step, i) => (
              <div key={i} className="flex gap-4 items-start">
                <CheckCircle2 size={20} className="text-[#9a86ab] mt-0.5 shrink-0" />
                <p className="text-[#5c5463] leading-7"><span className="font-semibold text-[#2b2433]">Langkah {i + 1}.</span> {step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

