import Image from "next/image";
import Link from "next/link";
import PublicShell from "@/components/PublicShell";
import { getPortfolio, getSettings, getSiteContent } from "@/lib/content";
import { fillTemplate, type ContentKey } from "@/lib/site-content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK COLLECTION";
  return {
    title: `Portofolio ${brand}`,
    description: `Portofolio karya busana custom ${brand} (ACUK): gaun, kebaya, dress, dan busana elegan buatan desainer Indonesia.`,
    alternates: { canonical: "/portfolio" },
    openGraph: { title: `Portofolio ${brand}`, description: `Koleksi karya busana custom ${brand}.`, url: "/portfolio" },
  };
}

export default async function PortfolioPage() {
  const [portfolioItems, settings, content] = await Promise.all([getPortfolio(), getSettings(), getSiteContent()]);
  const brand = settings.brand || "ACUK";
  const t = (key: ContentKey) => fillTemplate(content[key], { brand });
  const categories = [t("portfolio.allCategory"), ...Array.from(new Set(portfolioItems.map((p) => p.category).filter(Boolean)))];
  return (
    <PublicShell settings={settings} content={content}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <p className="eyebrow">{t("portfolio.eyebrow")}</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mt-3 sm:mt-4">
            <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight text-[#29272c] max-w-2xl">
              {t("portfolio.titleLead")} <span className="italic text-[#862543]">{t("portfolio.titleItalic")}</span>
            </h1>
            <p className="text-sm sm:text-base text-[#6a6368] max-w-md leading-7">
              {t("portfolio.desc")}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-7 sm:mt-10">
            {categories.map((c, i) => (
              <span
                key={c}
                className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs tracking-[0.08em] sm:tracking-[0.1em] uppercase border rounded-full ${
                  i === 0 ? "bg-[#862543] text-white border-[#862543] shadow-[0_8px_18px_-10px_rgba(134,37,67,0.6)]" : "bg-white text-[#6a6368] border-[#f1e4e9] shadow-[0_8px_18px_-14px_rgba(41,39,44,0.3)]"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          {portfolioItems.length === 0 ? (
            <p className="text-center text-[#6a6368] py-10">{t("portfolio.empty")}</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {portfolioItems.map((item) => (
                <Link key={item.id} href={`/portfolio/${item.id}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#f0e2e7] rounded-[24px] sm:rounded-[36px] border-[3px] sm:border-[5px] border-white shadow-[0_22px_45px_-26px_rgba(134,37,67,0.4)]">
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="mt-3 sm:mt-4 flex items-start justify-between gap-2 sm:gap-4">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#862543] font-semibold">{item.category}</p>
                      <h2 className="font-display text-lg sm:text-2xl mt-1.5 sm:mt-2 leading-snug text-[#29272c] group-hover:text-[#862543] transition-colors">{item.name}</h2>
                    </div>
                    {item.year && <span className="text-[10px] sm:text-xs text-[#8b8288] mt-1 shrink-0">{item.year}</span>}
                  </div>
                  <p className="mt-1.5 sm:mt-2 text-xs leading-6 sm:text-sm sm:leading-7 text-[#6a6368] line-clamp-2">{item.description}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
