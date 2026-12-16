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
          <div className="relative aspect-[4/5] rounded-t-[200px] rounded-b-[4px] overflow-hidden border border-[#e7dce1]">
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
          <div className="relative aspect-[4/5] rounded-[4px] overflow-hidden bg-[#f7eaef]">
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
                <div key={v.title}>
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
              <div key={s.no} className="card p-6">
                <p className="font-display text-3xl text-[#dcc2cc]">{s.no}</p>
                <h3 className="font-display text-xl mt-3 text-[#29272c]">{s.title}</h3>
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

