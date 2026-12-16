import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import { portfolioItems, defaultSettings } from "@/lib/data";
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return portfolioItems.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = portfolioItems.find((p) => p.id === id);
  if (!item) return { title: "Karya" };
  return { title: item.name, description: item.description };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { id } = await params;
  const item = portfolioItems.find((p) => p.id === id);
  if (!item) notFound();

  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || defaultSettings.whatsapp;
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(`Halo ACUK, saya tertarik dengan karya "${item.name}". Boleh konsultasi?`)}`;
  const others = portfolioItems.filter((p) => p.id !== item.id).slice(0, 3);

  return (
    <PublicShell>
      <section className="section-pad bg-[#fff9fa]">
        <div className="container-shell">
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm text-[#7a6a6c] hover:text-[#b85c72] mb-8">
            <ArrowLeft size={16} /> Kembali ke Portfolio
          </Link>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="relative aspect-[3/4] rounded-[4px] overflow-hidden bg-[#ebcfcf] border border-[#eadadb]">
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
              <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#3d2c2e]">{item.name}</h1>
              <p className="mt-7 text-base leading-8 text-[#7a6a6c] max-w-xl">{item.description}</p>

              <div className="mt-10 border-t border-[#eadadb] pt-8 space-y-4">
                <div className="flex gap-6 text-sm">
                  <span className="text-[#9a8a8c] w-28">Kategori</span>
                  <span className="text-[#3d2c2e] font-medium">{item.category}</span>
                </div>
                {item.year && (
                  <div className="flex gap-6 text-sm">
                    <span className="text-[#9a8a8c] w-28">Tahun</span>
                    <span className="text-[#3d2c2e] font-medium">{item.year}</span>
                  </div>
                )}
                <div className="flex gap-6 text-sm">
                  <span className="text-[#9a8a8c] w-28">Dibuat oleh</span>
                  <span className="text-[#3d2c2e] font-medium">ACUK</span>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary">
                  Pesan desain serupa <ArrowRight size={16} />
                </a>
                <Link href="/contact" className="btn-outline">Hubungi kami</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white border-t border-[#f0e6e7]">
        <div className="container-shell">
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow">Karya lainnya</p>
              <h2 className="font-display text-3xl md:text-4xl mt-3 text-[#3d2c2e]">Lihat karya lain</h2>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {others.map((p) => (
              <Link key={p.id} href={`/portfolio/${p.id}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#ebcfcf] rounded-[4px] border border-[#eadadb]">
                  <Image src={p.image_url} alt={p.name} fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#b85c72] font-semibold mt-4">{p.category}</p>
                <h3 className="font-display text-2xl mt-2 text-[#3d2c2e] group-hover:text-[#b85c72] transition-colors">{p.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
