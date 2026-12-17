import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import { getPortfolio, getSettings, getSiteContent } from "@/lib/content";
import { fillTemplate, type ContentKey } from "@/lib/site-content";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const items = await getPortfolio();
  const item = items.find((p) => p.id === id);
  if (!item) return { title: "Karya" };
  return { title: item.name, description: item.description };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { id } = await params;
  const [portfolioItems, settings, content] = await Promise.all([getPortfolio(), getSettings(), getSiteContent()]);
  const item = portfolioItems.find((p) => p.id === id);
  if (!item) notFound();

  const brand = settings.brand || "ACUK";
  const t = (key: ContentKey, vars: Record<string, string> = {}) => fillTemplate(content[key], { brand, ...vars });
  const wa = settings.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(t("portfolioDetail.waMessage", { item: item.name }))}`;
  const others = portfolioItems.filter((p) => p.id !== item.id).slice(0, 3);

  return (
    <PublicShell settings={settings} content={content}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <Link href="/portfolio" className="inline-flex items-center gap-2 px-4 py-2 -ml-1 rounded-full text-xs sm:text-sm text-[#6a6368] hover:text-[#862543] hover:bg-white/70 mb-5 sm:mb-8 transition-colors">
            <ArrowLeft size={16} /> {t("portfolioDetail.back")}
          </Link>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="relative aspect-[3/4] max-h-[520px] sm:max-h-none rounded-[36px] sm:rounded-[44px] overflow-hidden bg-[#f0e2e7] border-[5px] sm:border-[6px] border-white shadow-[0_34px_65px_-30px_rgba(134,37,67,0.42)]">
              <Image
                src={item.image_url}
                alt={item.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="lg:py-6">
              <p className="eyebrow">{item.category}{item.year ? ` · ${item.year}` : ""}</p>
              <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight mt-3 sm:mt-4 text-[#29272c]">{item.name}</h1>
              <p className="mt-5 sm:mt-7 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368] max-w-xl">{item.description}</p>

              <div className="mt-7 sm:mt-10 border-t border-[#e7dce1] pt-6 sm:pt-8 space-y-3 sm:space-y-4">
                <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
                  <span className="text-[#8b8288] w-24 sm:w-28 shrink-0">{t("portfolioDetail.labelCategory")}</span>
                  <span className="text-[#29272c] font-medium">{item.category}</span>
                </div>
                {item.year && (
                  <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
                    <span className="text-[#8b8288] w-24 sm:w-28 shrink-0">{t("portfolioDetail.labelYear")}</span>
                    <span className="text-[#29272c] font-medium">{item.year}</span>
                  </div>
                )}
                <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
                  <span className="text-[#8b8288] w-24 sm:w-28 shrink-0">{t("portfolioDetail.labelCreator")}</span>
                  <span className="text-[#29272c] font-medium">{brand}</span>
                </div>
              </div>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary">
                  {t("portfolioDetail.orderCta")} <ArrowRight size={16} />
                </a>
                <Link href="/contact" className="btn-outline">{t("portfolioDetail.contactCta")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section-pad bg-white border-t border-[#eadfe4]">
          <div className="container-shell">
            <div className="flex items-end justify-between gap-6 mb-6 sm:mb-10">
              <div>
                <p className="eyebrow">{t("portfolioDetail.othersEyebrow")}</p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl mt-3 text-[#29272c]">{t("portfolioDetail.othersTitle")}</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {others.map((p) => (
                <Link key={p.id} href={`/portfolio/${p.id}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#f0e2e7] rounded-[24px] sm:rounded-[32px] border-[3px] sm:border-[5px] border-white shadow-[0_24px_50px_-28px_rgba(134,37,67,0.38)]">
                    <Image src={p.image_url} alt={p.name} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(max-width: 640px) 50vw, 33vw" />
                  </div>
                  <p className="text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#862543] font-semibold mt-3 sm:mt-4">{p.category}</p>
                  <h3 className="font-display text-base sm:text-2xl mt-1.5 sm:mt-2 text-[#29272c] group-hover:text-[#862543] transition-colors">{p.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
