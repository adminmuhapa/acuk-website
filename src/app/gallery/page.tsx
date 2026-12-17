import Image from "next/image";
import PublicShell from "@/components/PublicShell";
import { getGallery, getSettings, getSiteContent } from "@/lib/content";
import { fillTemplate, type ContentKey } from "@/lib/site-content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const brand = settings.brand || "ACUK COLLECTION";
  return {
    title: `Galeri ${brand}`,
    description: `Galeri foto karya, proses jahit, dan detail busana custom ${brand} (ACUK).`,
    alternates: { canonical: "/gallery" },
    openGraph: { title: `Galeri ${brand}`, description: `Galeri karya dan proses busana custom ${brand}.`, url: "/gallery" },
  };
}

export default async function GalleryPage() {
  const [galleryItems, settings, content] = await Promise.all([getGallery(), getSettings(), getSiteContent()]);
  const brand = settings.brand || "ACUK";
  const t = (key: ContentKey) => fillTemplate(content[key], { brand });
  return (
    <PublicShell settings={settings} content={content}>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <p className="eyebrow">{t("gallery.eyebrow")}</p>
          <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight mt-3 sm:mt-4 text-[#29272c] max-w-2xl">
            {t("gallery.titleLead")} <span className="italic text-[#862543]">{t("gallery.titleItalic")}</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#6a6368] max-w-xl leading-7">
            {t("gallery.desc")}
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 [column-fill:_balance]">
          {galleryItems.map((item, idx) => (
            <div key={item.id} className="mb-4 sm:mb-5 break-inside-avoid group">
              <div className={`relative overflow-hidden rounded-[28px] sm:rounded-[36px] border-[4px] sm:border-[5px] border-white bg-[#f7eaef] shadow-[0_24px_50px_-28px_rgba(134,37,67,0.38)] ${idx % 3 === 0 ? "aspect-[3/4]" : idx % 3 === 1 ? "aspect-[4/5]" : "aspect-square"}`}>
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29272c]/60 via-transparent to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 translate-y-0 opacity-100 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#efd9e0]">{item.category}</p>
                  <p className="font-display text-lg sm:text-xl text-white mt-1">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
