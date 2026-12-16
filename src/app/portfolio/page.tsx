import Image from "next/image";
import Link from "next/link";
import PublicShell from "@/components/PublicShell";
import { getPortfolio } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Koleksi karya busana custom ACUK — elegan, berkarakter, dan dibuat khusus.",
};

export default async function PortfolioPage() {
  const portfolioItems = await getPortfolio();
  const categories = ["Semua", ...Array.from(new Set(portfolioItems.map((p) => p.category).filter(Boolean)))];
  return (
    <PublicShell>
      <section className="section-pad bg-[#f5f1f8]">
        <div className="container-shell">
          <p className="eyebrow">Portfolio</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mt-4">
            <h1 className="font-display text-5xl md:text-6xl leading-tight text-[#2b2433] max-w-2xl">
              Karya yang berbicara lewat <span className="italic text-[#6d4f82]">detail.</span>
            </h1>
            <p className="text-[#6e6475] max-w-md leading-7">
              Jelajahi koleksi busana custom yang pernah dibuat ACUK — dari casual, kebaya, hingga bridal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-10">
            {categories.map((c, i) => (
              <span
                key={c}
                className={`px-4 py-2 text-xs tracking-[0.1em] uppercase border rounded-full ${
                  i === 0 ? "bg-[#6d4f82] text-white border-[#6d4f82]" : "bg-white text-[#6e6475] border-[#e7e1ec]"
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
            <p className="text-center text-[#6e6475] py-10">Belum ada karya yang ditambahkan.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioItems.map((item) => (
                <Link key={item.id} href={`/portfolio/${item.id}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#e6dcef] rounded-[4px] border border-[#e7e1ec]">
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#6d4f82] font-semibold">{item.category}</p>
                      <h2 className="font-display text-2xl mt-2 text-[#2b2433] group-hover:text-[#6d4f82] transition-colors">{item.name}</h2>
                    </div>
                    {item.year && <span className="text-xs text-[#8a8291] mt-1">{item.year}</span>}
                  </div>
                  <p className="mt-2 text-sm leading-7 text-[#6e6475] line-clamp-2">{item.description}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
