import Image from "next/image";
import PublicShell from "@/components/PublicShell";
import { getGallery } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Galeri foto karya, proses, dan detail busana ACUK.",
};

export default async function GalleryPage() {
  const galleryItems = await getGallery();
  return (
    <PublicShell>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <p className="eyebrow">Gallery</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#29272c] max-w-2xl">
            Momen & detail <span className="italic text-[#862543]">di balik karya.</span>
          </h1>
          <p className="mt-5 text-[#6a6368] max-w-xl leading-7">
            Dari proses jahit, pemilihan kain, hingga hasil akhir yang siap dipakai.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {galleryItems.map((item, idx) => (
            <div key={item.id} className="mb-5 break-inside-avoid group">
              <div className={`relative overflow-hidden rounded-[36px] border-[5px] border-white bg-[#f7eaef] shadow-[0_24px_50px_-28px_rgba(134,37,67,0.38)] ${idx % 3 === 0 ? "aspect-[3/4]" : idx % 3 === 1 ? "aspect-[4/5]" : "aspect-square"}`}>
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29272c]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#efd9e0]">{item.category}</p>
                  <p className="font-display text-xl text-white mt-1">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}

