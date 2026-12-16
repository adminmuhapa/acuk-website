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
      <section className="section-pad bg-[#f5f1f8]">
        <div className="container-shell">
          <p className="eyebrow">Fashion Show & Kompetisi</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#2b2433] max-w-3xl">
            Jejak karya di <span className="italic text-[#6d4f82]">panggung.</span>
          </h1>
          <p className="mt-5 text-[#6e6475] max-w-xl leading-7">
            Dokumentasi momen ketika karya ACUK tampil di fashion show dan kompetisi.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell space-y-10">
          {fashionShows.map((item, idx) => (
            <article key={item.id} className={`grid lg:grid-cols-2 gap-0 border border-[#e7e1ec] rounded-[4px] overflow-hidden bg-[#fcfafd] ${idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative min-h-[340px] lg:min-h-[460px] bg-[#e6dcef]">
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
                <h2 className="font-display text-4xl md:text-5xl mt-4 text-[#2b2433] leading-tight">{item.title}</h2>
                <p className="mt-5 text-base leading-8 text-[#6e6475]">{item.description}</p>
                <div className="mt-8 flex flex-col gap-3 text-sm text-[#6e6475]">
                  <span className="flex items-center gap-3"><Calendar size={16} className="text-[#9a86ab]" /> {formatDate(item.date)}</span>
                  <span className="flex items-center gap-3"><MapPin size={16} className="text-[#9a86ab]" /> {item.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}

