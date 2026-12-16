import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Sparkles, Ruler } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import SectionHeading from "@/components/SectionHeading";
import { getSettings } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Kenali ACUK, fashion designer yang menghadirkan busana custom elegan dan berkarakter.",
};

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <PublicShell>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="eyebrow">Tentang ACUK</p>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mt-5 text-[#29272c]">
              Dibuat dengan hati, <span className="italic text-[#862543]">untukmu.</span>
            </h1>
            <p className="mt-7 text-base leading-8 text-[#6a6368] max-w-xl">
              {settings.about_short}
            </p>
          </div>
          <div className="relative aspect-[4/5] rounded-[56px] overflow-hidden border-[6px] border-white bg-[#f0e2e7] shadow-[0_36px_70px_-30px_rgba(134,37,67,0.45)]">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop"
              alt="Detail karya ACUK"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-14 items-start">
          <div className="relative aspect-[4/5] rounded-[44px] overflow-hidden border-[6px] border-white bg-[#f7eaef] shadow-[0_30px_60px_-30px_rgba(134,37,67,0.4)]">
            <Image
              src="https://images.unsplash.com/photo-1528459061998-56fd57ad86e3?q=80&w=1200&auto=format&fit=crop"
              alt="Kain dan proses desain"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow">Cerita ACUK</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight mt-4 text-[#29272c]">
              Setiap jahitan punya cerita.
            </h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-[#6a6368]">
              {settings.about_story.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 grid sm:grid-cols-3 gap-6">
              {[
                { icon: <Heart size={20} />, title: "Personal", desc: "Desain disesuaikan dengan karakter dan kebutuhanmu." },
                { icon: <Ruler size={20} />, title: "Presisi", desc: "Ukuran dan detail dikerjakan dengan teliti." },
                { icon: <Sparkles size={20} />, title: "Elegan", desc: "Hasil akhir yang rapi, anggun, dan berkelas." },
              ].map((v) => (
                <div key={v.title} className="rounded-[28px] bg-[#fbf7f9] border border-[#f3e8ed] p-5 shadow-[0_16px_36px_-26px_rgba(134,37,67,0.3)]">
                  <div className="w-11 h-11 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center">{v.icon}</div>
                  <h3 className="font-semibold mt-4 text-[#29272c]">{v.title}</h3>
                  <p className="text-sm leading-7 text-[#6a6368] mt-2">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#fbf7f9]">
        <div className="container-shell text-center max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Proses"
            title="Dari ide sampai jadi"
            desc="Proses yang nyaman dan transparan, supaya kamu tahu setiap langkah pembuatan busanamu."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14 text-left">
            {[
              { no: "01", title: "Konsultasi", desc: "Ceritakan kebutuhan, referensi, dan momen yang ingin kamu hadiri." },
              { no: "02", title: "Desain & Bahan", desc: "Pilih model, warna, dan bahan yang paling cocok." },
              { no: "03", title: "Pengukuran & Jahit", desc: "Proses jahit dilakukan dengan detail dan presisi." },
              { no: "04", title: "Fitting & Selesai", desc: "Pastikan semuanya pas sebelum busana diserahkan." },
            ].map((s) => (
              <div key={s.no} className="card card-hover p-6">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f7e9ee] text-[#862543] font-display text-lg">{s.no}</span>
                <h3 className="font-display text-xl mt-4 text-[#29272c]">{s.title}</h3>
                <p className="text-sm leading-7 text-[#6a6368] mt-2">{s.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/services" className="btn-primary mt-12 inline-flex">
            Lihat layanan <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}

