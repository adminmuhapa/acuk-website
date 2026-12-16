import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import { getFashionShows } from "@/lib/content";
import { formatDate } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fashion Show",
  description: "Dokumentasi fashion show dan kompetisi yang pernah diikuti ACUK.",
};

export default async function FashionShowPage() {
  const fashionShows = await getFashionShows();
  return (
    <PublicShell>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell">
          <p className="eyebrow">Fashion Show & Kompetisi</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#29272c] max-w-3xl">
            Jejak karya di <span className="italic text-[#862543]">panggung.</span>
          </h1>
          <p className="mt-5 text-[#6a6368] max-w-xl leading-7">
            Dokumentasi momen ketika karya ACUK tampil di fashion show dan kompetisi.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell space-y-10">
          {fashionShows.map((item, idx) => (
            <article key={item.id} className={`grid lg:grid-cols-2 gap-0 border border-[#f1e4e9] rounded-[40px] overflow-hidden bg-[#fefbfc] shadow-[0_26px_55px_-30px_rgba(134,37,67,0.35)] ${idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative min-h-[340px] lg:min-h-[460px] bg-[#f0e2e7]">
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <p className="eyebrow">{item.event}</p>
                <h2 className="font-display text-4xl md:text-5xl mt-4 text-[#29272c] leading-tight">{item.title}</h2>
                <p className="mt-5 text-base leading-8 text-[#6a6368]">{item.description}</p>
                <div className="mt-8 flex flex-col gap-3 text-sm text-[#6a6368]">
                  <span className="flex items-center gap-3"><Calendar size={16} className="text-[#b07a8c]" /> {formatDate(item.date)}</span>
                  <span className="flex items-center gap-3"><MapPin size={16} className="text-[#b07a8c]" /> {item.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}

