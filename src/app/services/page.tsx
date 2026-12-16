import { ArrowRight, Scissors, Sparkles, Heart, Ruler, MessageCircle, Flower2, CheckCircle2 } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import SectionHeading from "@/components/SectionHeading";
import { getServices, getSettings } from "@/lib/content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: "Services",
    description: `Layanan ${settings.brand}: custom design, tailoring, kebaya, bridal, alteration, dan konsultasi fashion.`,
  };
}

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
  const brand = settings.brand || "ACUK";
  const wa = settings.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(`Halo ${brand}, saya ingin konsultasi layanan.`)}`;

  return (
    <PublicShell settings={settings}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell max-w-3xl">
          <p className="eyebrow">Layanan</p>
          <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight mt-3 sm:mt-4 text-[#29272c]">
            Layanan yang dibuat <span className="italic text-[#862543]">untukmu.</span>
          </h1>
          <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368] max-w-2xl">
            Apapun kebutuhan busanamu — dari desain custom, jahit, kebaya, hingga gaun spesial —
            {brand} siap membantu mewujudkannya dengan hasil yang rapi dan elegan.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid md:grid-cols-2 gap-4 sm:gap-7">
          {services.map((s) => (
            <div key={s.id} className="card card-hover p-6 sm:p-8 md:p-9 flex gap-4 sm:gap-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0">
                {iconMap[s.icon] || <Sparkles size={24} />}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-xl sm:text-2xl md:text-3xl text-[#29272c]">{s.name}</h2>
                <p className="mt-2.5 sm:mt-3 text-sm leading-7 text-[#6a6368]">{s.description}</p>
                <p className="mt-4 sm:mt-5 inline-flex items-center gap-2 text-[11px] sm:text-xs tracking-[0.08em] uppercase text-[#862543] font-semibold">
                  <span className="w-5 h-px bg-[#d9bcc6]" /> {s.price_note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-[#fbf7f9]">
        <div className="container-shell grid lg:grid-cols-2 gap-8 lg:gap-14 items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Cara Pemesanan"
              title="Mudah, personal, dan transparan."
              desc={`Kamu bisa mulai hanya dengan chat WhatsApp. Ceritakan idemu, sisanya biar ${brand} bantu.`}
            />
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary mt-7 sm:mt-10">
              Mulai konsultasi <ArrowRight size={16} />
            </a>
          </div>
          <div className="space-y-3.5 sm:space-y-5">
            {[
              `Hubungi ${brand} via WhatsApp dan ceritakan kebutuhanmu.`,
              "Konsultasi desain, bahan, dan estimasi biaya.",
              "Pengukuran dan konfirmasi detail pesanan.",
              "Proses pengerjaan dengan update progres yang bisa dilacak.",
              "Fitting, pelunasan, dan pesanan siap diserahkan.",
            ].map((step, i) => (
              <div key={i} className="card flex gap-3 sm:gap-4 items-start p-4 sm:p-5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#f7e9ee] flex items-center justify-center shrink-0">
                  <CheckCircle2 size={17} className="text-[#862543]" />
                </span>
                <p className="text-sm sm:text-base text-[#575257] leading-6 sm:leading-7 pt-1 sm:pt-0.5"><span className="font-semibold text-[#29272c]">Langkah {i + 1}.</span> {step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

