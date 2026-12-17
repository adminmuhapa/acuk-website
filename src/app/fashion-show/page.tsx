import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import { getFashionShows, getSettings, getSiteContent } from "@/lib/content";
import { fillTemplate, type ContentKey } from "@/lib/site-content";
import { formatDate } from "@/lib/data";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK COLLECTION";
  return {
    title: `Fashion Show ${brand}`,
    description: `Dokumentasi fashion show dan kompetisi busana yang pernah diikuti ${brand} (ACUK).`,
    alternates: { canonical: "/fashion-show" },
    openGraph: { title: `Fashion Show ${brand}`, description: `Jejak karya ${brand} di fashion show dan kompetisi.`, url: "/fashion-show" },
  };
}

export default async function FashionShowPage() {
  const [fashionShows, settings, content] = await Promise.all([getFashionShows(), getSettings(), getSiteContent()]);
  const brand = settings.brand || "ACUK";
  const t = (key: ContentKey) => fillTemplate(content[key], { brand });
  return (
    <PublicShell settings={settings} content={content}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <p className="eyebrow">{t("fashionShow.eyebrow")}</p>
          <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight mt-3 sm:mt-4 text-[#29272c] max-w-3xl">
            {t("fashionShow.titleLead")} <span className="italic text-[#862543]">{t("fashionShow.titleItalic")}</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#6a6368] max-w-xl leading-7">
            {t("fashionShow.desc")}
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell space-y-6 sm:space-y-10">
          {fashionShows.map((item, idx) => (
            <article key={item.id} className={`grid lg:grid-cols-2 gap-0 border border-[#f1e4e9] rounded-[32px] sm:rounded-[40px] overflow-hidden bg-[#fefbfc] shadow-[0_26px_55px_-30px_rgba(134,37,67,0.35)] ${idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative min-h-[240px] sm:min-h-[340px] lg:min-h-[460px] bg-[#f0e2e7]">
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center">
                <p className="eyebrow">{item.event}</p>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mt-3 sm:mt-4 text-[#29272c] leading-tight">{item.title}</h2>
                <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368]">{item.description}</p>
                <div className="mt-6 sm:mt-8 flex flex-col gap-2.5 sm:gap-3 text-xs sm:text-sm text-[#6a6368]">
                  <span className="flex items-center gap-2.5 sm:gap-3"><Calendar size={16} className="text-[#b07a8c] shrink-0" /> {formatDate(item.date)}</span>
                  <span className="flex items-center gap-2.5 sm:gap-3"><MapPin size={16} className="text-[#b07a8c] shrink-0" /> {item.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
