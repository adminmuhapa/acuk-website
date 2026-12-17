import { ArrowRight, Scissors, Sparkles, Heart, Ruler, MessageCircle, Flower2, CheckCircle2 } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import SectionHeading from "@/components/SectionHeading";
import { getServices, getSettings, getSiteContent } from "@/lib/content";
import { fillTemplate, type ContentKey } from "@/lib/site-content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK COLLECTION";
  return {
    title: `Layanan ${brand}`,
    description: `Layanan ${brand} (ACUK): desain busana custom, jahit, kebaya, gaun pengantin, party dress, alteration, dan konsultasi fashion. Melayani seluruh Indonesia.`,
    alternates: { canonical: "/services" },
    openGraph: {
      title: `Layanan ${brand} | Busana Custom & Jahit`,
      description: `Desain custom, jahit, kebaya, gaun, dan konsultasi fashion oleh ${brand}. Melayani seluruh Indonesia.`,
      url: "/services",
    },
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
  const [services, settings, content] = await Promise.all([getServices(), getSettings(), getSiteContent()]);
  const brand = settings.brand || "ACUK";
  const t = (key: ContentKey, vars: Record<string, string | number> = {}) =>
    fillTemplate(content[key], { brand, ...vars });
  const wa = settings.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(t("servicesPage.waMessage"))}`;
  const steps = [
    t("servicesPage.step1"),
    t("servicesPage.step2"),
    t("servicesPage.step3"),
    t("servicesPage.step4"),
    t("servicesPage.step5"),
  ];

  return (
    <PublicShell settings={settings} content={content}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell max-w-3xl">
          <p className="eyebrow">{t("servicesPage.eyebrow")}</p>
          <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight mt-3 sm:mt-4 text-[#29272c]">
            {t("servicesPage.titleLead")} <span className="italic text-[#862543]">{t("servicesPage.titleItalic")}</span>
          </h1>
          <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368] max-w-2xl">
            {t("servicesPage.desc")}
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
              eyebrow={t("servicesPage.stepsEyebrow")}
              title={t("servicesPage.stepsTitle")}
              desc={t("servicesPage.stepsDesc")}
            />
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary mt-7 sm:mt-10">
              {t("servicesPage.stepsCta")} <ArrowRight size={16} />
            </a>
          </div>
          <div className="space-y-3.5 sm:space-y-5">
            {steps.map((step, i) => (
              <div key={i} className="card flex gap-3 sm:gap-4 items-start p-4 sm:p-5">
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#f7e9ee] flex items-center justify-center shrink-0">
                  <CheckCircle2 size={17} className="text-[#862543]" />
                </span>
                <p className="text-sm sm:text-base text-[#575257] leading-6 sm:leading-7 pt-1 sm:pt-0.5"><span className="font-semibold text-[#29272c]">{t("servicesPage.stepLabel", { n: i + 1 })}</span> {step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
