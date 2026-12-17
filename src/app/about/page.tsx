import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Sparkles, Ruler } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import SectionHeading from "@/components/SectionHeading";
import { getSettings, getSiteContent } from "@/lib/content";
import { fillTemplate, type ContentKey } from "@/lib/site-content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK COLLECTION";
  return {
    title: `Tentang ${brand}`,
    description: `Kenali ${brand} (ACUK), fashion designer Indonesia yang menghadirkan busana custom elegan, kebaya, gaun, dan jahit berkualitas. Melayani seluruh Indonesia.`,
    alternates: { canonical: "/about" },
    openGraph: {
      title: `Tentang ${brand} | Fashion Designer Indonesia`,
      description: `Kenali ${brand} (ACUK), fashion designer Indonesia untuk busana custom elegan dan berkarakter.`,
      url: "/about",
    },
  };
}

export default async function AboutPage() {
  const [settings, content] = await Promise.all([getSettings(), getSiteContent()]);
  const brand = settings.brand || "ACUK";
  const t = (key: ContentKey) => fillTemplate(content[key], { brand });
  const values = [
    { icon: <Heart size={20} />, title: t("about.value1Title"), desc: t("about.value1Desc") },
    { icon: <Ruler size={20} />, title: t("about.value2Title"), desc: t("about.value2Desc") },
    { icon: <Sparkles size={20} />, title: t("about.value3Title"), desc: t("about.value3Desc") },
  ];
  const steps = [
    { no: "01", title: t("about.step1Title"), desc: t("about.step1Desc") },
    { no: "02", title: t("about.step2Title"), desc: t("about.step2Desc") },
    { no: "03", title: t("about.step3Title"), desc: t("about.step3Desc") },
    { no: "04", title: t("about.step4Title"), desc: t("about.step4Desc") },
  ];
  return (
    <PublicShell settings={settings} content={content}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div>
            <p className="eyebrow">{t("about.heroEyebrow")}</p>
            <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-[1.05] mt-4 sm:mt-5 text-[#29272c]">
              {t("about.heroTitleLead")} <span className="italic text-[#862543]">{t("about.heroTitleItalic")}</span>
            </h1>
            <p className="mt-5 sm:mt-7 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368] max-w-xl">
              {settings.about_short}
            </p>
          </div>
          <div className="relative aspect-[4/5] max-h-[460px] sm:max-h-none rounded-[40px] sm:rounded-[56px] overflow-hidden border-[5px] sm:border-[6px] border-white bg-[#f0e2e7] shadow-[0_36px_70px_-30px_rgba(134,37,67,0.45)]">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop"
              alt={`Detail karya ${brand}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-8 lg:gap-14 items-start">
          <div className="relative aspect-[4/5] max-h-[440px] sm:max-h-none rounded-[36px] sm:rounded-[44px] overflow-hidden border-[5px] sm:border-[6px] border-white bg-[#f7eaef] shadow-[0_30px_60px_-30px_rgba(134,37,67,0.4)]">
            <Image
              src="https://images.unsplash.com/photo-1528459061998-56fd57ad86e3?q=80&w=1200&auto=format&fit=crop"
              alt="Kain dan proses desain"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">{t("about.storyEyebrow")}</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mt-3 sm:mt-4 text-[#29272c]">
              {t("about.storyTitle")}
            </h2>
            <div className="mt-5 sm:mt-7 space-y-4 sm:space-y-5 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368]">
              {settings.about_story.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-8 sm:mt-10 grid sm:grid-cols-3 gap-4 sm:gap-6">
              {values.map((v) => (
                <div key={v.title} className="rounded-[24px] sm:rounded-[28px] bg-[#fbf7f9] border border-[#f3e8ed] p-4 sm:p-5 shadow-[0_16px_36px_-26px_rgba(134,37,67,0.3)]">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center">{v.icon}</div>
                  <h3 className="font-semibold mt-3 sm:mt-4 text-[#29272c]">{v.title}</h3>
                  <p className="text-xs sm:text-sm leading-6 sm:leading-7 text-[#6a6368] mt-1.5 sm:mt-2">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#fbf7f9]">
        <div className="container-shell text-center max-w-3xl mx-auto">
          <SectionHeading
            eyebrow={t("about.processEyebrow")}
            title={t("about.processTitle")}
            desc={t("about.processDesc")}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10 sm:mt-14 text-left">
            {steps.map((s) => (
              <div key={s.no} className="card card-hover p-5 sm:p-6">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f7e9ee] text-[#862543] font-display text-lg">{s.no}</span>
                <h3 className="font-display text-xl mt-4 text-[#29272c]">{s.title}</h3>
                <p className="text-sm leading-7 text-[#6a6368] mt-2">{s.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/services" className="btn-primary mt-9 sm:mt-12 inline-flex">
            {t("about.cta")} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
