import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Scissors, Sparkles, Heart, Ruler, MessageCircle, Flower2, MapPin, Clock } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import SectionHeading from "@/components/SectionHeading";
import { getPortfolio, getServices, getFashionShows, getSettings } from "@/lib/content";

const iconMap: Record<string, React.ReactNode> = {
  sparkles: <Sparkles size={22} />,
  scissors: <Scissors size={22} />,
  flower: <Flower2 size={22} />,
  heart: <Heart size={22} />,
  ruler: <Ruler size={22} />,
  message: <MessageCircle size={22} />,
};

export default async function Home() {
  const [portfolioItems, services, fashionShows, settings] = await Promise.all([
    getPortfolio(),
    getServices(),
    getFashionShows(),
    getSettings(),
  ]);
  const wa = process.env.NEXT_PUBLIC_WA_NUMBER || settings.whatsapp;
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent("Halo ACUK, saya ingin konsultasi/pesan busana custom.")}`;
  const featured = (portfolioItems.filter((p) => p.featured).length ? portfolioItems.filter((p) => p.featured) : portfolioItems).slice(0, 3);
  const show = fashionShows[0];

  return (
    <PublicShell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f5f1f8]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#e6dcef]/50 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-[#ece4f1]/70 blur-3xl" />
        </div>
        <div className="container-shell grid lg:grid-cols-2 gap-10 items-center min-h-[calc(100vh-78px)] py-16 relative">
          <div className="max-w-xl">
            <p className="eyebrow">Custom Fashion & Tailoring</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.02] mt-5 text-[#2b2433]">
              Show your personality,
              <span className="block text-[#6d4f82] italic">your fashion choice.</span>
            </h1>
            <p className="mt-7 text-base md:text-lg leading-8 text-[#6e6475] max-w-lg">
              ACUK menghadirkan busana custom yang dibuat dengan detail, rasa, dan keanggunan —
              untuk setiap momen berharga Anda.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary">
                Konsultasi via WhatsApp <ArrowRight size={16} />
              </a>
              <Link href="/portfolio" className="btn-outline">
                Lihat Portfolio
              </Link>
            </div>
            <div className="mt-14 flex gap-10">
              <div>
                <p className="font-display text-3xl text-[#6d4f82]">Custom</p>
                <p className="text-xs tracking-[0.14em] uppercase text-[#6e6475] mt-1">Dibuat khusus</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#6d4f82]">Detail</p>
                <p className="text-xs tracking-[0.14em] uppercase text-[#6e6475] mt-1">Setiap jahitan</p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#6d4f82]">Elegan</p>
                <p className="text-xs tracking-[0.14em] uppercase text-[#6e6475] mt-1">Di setiap momen</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-t-[220px] rounded-b-[8px] overflow-hidden border border-[#e7e1ec] bg-[#e6dcef]">
              <Image
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1400&auto=format&fit=crop"
                alt="ACUK fashion"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -left-6 bottom-10 bg-white/95 backdrop-blur border border-[#e7e1ec] p-5 shadow-sm max-w-[240px] hidden md:block">
              <p className="font-display text-xl text-[#2b2433] leading-snug">"Busana yang mencerminkan dirimu."</p>
              <p className="text-xs tracking-[0.14em] uppercase text-[#6d4f82] mt-3">— ACUK</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-pad bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <div className="aspect-[4/5] relative rounded-[4px] overflow-hidden bg-[#f1ecf5]">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop"
                alt="Proses desain ACUK"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-[#f5f1f8] border border-[#e7e1ec] px-8 py-6">
              <p className="font-display text-2xl text-[#6d4f82]">Made with love</p>
              <p className="text-xs tracking-[0.14em] uppercase text-[#6e6475] mt-1">& attention to detail</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Tentang ACUK</p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight mt-4 text-[#2b2433]">
              Lebih dari sekadar busana, ini tentang <span className="italic text-[#6d4f82]">karaktermu.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-[#6e6475]">
              {settings.about_short}
            </p>
            <p className="mt-4 text-base leading-8 text-[#6e6475]">
              Setiap karya dibuat melalui proses yang personal — dari konsultasi, pemilihan bahan, hingga
              jahitan akhir — supaya kamu mendapatkan busana yang nyaman, pas, dan percaya diri memakainya.
            </p>
            <Link href="/about" className="btn-outline mt-9">
              Kenali ACUK lebih dekat <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="section-pad bg-[#f8f6fa]">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <SectionHeading
              align="left"
              eyebrow="Portfolio"
              title="Karya pilihan ACUK"
              desc="Setiap desain dibuat khusus untuk menghadirkan versi terbaik dari dirimu."
            />
            <Link href="/portfolio" className="btn-outline shrink-0 w-fit">Lihat semua</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-7">
            {featured.map((item) => (
              <Link key={item.id} href="/portfolio" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#e6dcef] rounded-[4px]">
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2b2433]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-[#6d4f82] font-semibold">{item.category}</p>
                <h3 className="font-display text-2xl mt-2 text-[#2b2433] group-hover:text-[#6d4f82] transition-colors">{item.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad bg-white">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Layanan"
            title="Apa yang bisa ACUK buat untukmu"
            desc="Dari konsultasi desain hingga jahitan akhir, semuanya dikerjakan dengan perhatian pada detail."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {services.map((s) => (
              <div key={s.id} className="card p-7 hover:-translate-y-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center">
                  {iconMap[s.icon] || <Sparkles size={22} />}
                </div>
                <h3 className="font-display text-2xl mt-5 text-[#2b2433]">{s.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6e6475]">{s.description}</p>
                <p className="mt-5 text-xs tracking-[0.08em] uppercase text-[#6d4f82] font-semibold">{s.price_note}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary">
              Diskusikan kebutuhanmu <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FASHION SHOW HIGHLIGHT */}
      {show && (
        <section className="section-pad bg-[#f5f1f8]">
          <div className="container-shell grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[5/4] rounded-[4px] overflow-hidden bg-[#e6dcef]">
              <Image
                src={show.image_url}
                alt={show.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <p className="eyebrow">Fashion Show & Kompetisi</p>
              <h2 className="font-display text-4xl md:text-5xl leading-tight mt-4 text-[#2b2433]">
                Karya yang pernah tampil di panggung.
              </h2>
              <p className="mt-6 text-[#6d4f82] font-semibold">{show.title}</p>
              <p className="mt-2 text-base leading-8 text-[#6e6475]">{show.description}</p>
              <div className="mt-6 flex flex-col gap-3 text-sm text-[#6e6475]">
                <span className="flex items-center gap-3"><MapPin size={16} className="text-[#9a86ab]" /> {show.event} — {show.location}</span>
                {show.date && (
                  <span className="flex items-center gap-3"><Clock size={16} className="text-[#9a86ab]" /> {new Date(show.date).toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</span>
                )}
              </div>
              <Link href="/fashion-show" className="btn-outline mt-9">
                Lihat dokumentasi <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative py-24 bg-[#2b2433] overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: "radial-gradient(circle at 20% 50%, #8e74a3 0, transparent 35%), radial-gradient(circle at 80% 30%, #8e74a3 0, transparent 30%)"}} />
        <div className="container-shell relative text-center max-w-3xl mx-auto">
          <p className="eyebrow !text-[#e6dcef]">Mulai dari ide kecil</p>
          <h2 className="font-display text-4xl md:text-5xl leading-tight mt-5 text-white">
            Punya ide busana impian? <span className="italic text-[#d8cceb]">Mari wujudkan.</span>
          </h2>
          <p className="mt-6 text-[#d8d1de] leading-8">
            Ceritakan kebutuhanmu lewat WhatsApp. ACUK akan bantu dari konsultasi desain sampai busana siap dipakai.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary !bg-[#8e74a3] !border-[#8e74a3] !text-[#2b2433] hover:!bg-[#b79ac8]">
              Chat WhatsApp <ArrowRight size={16} />
            </a>
            <Link href="/track" className="btn-outline !border-[#7a7083] !text-[#f0ecf3] hover:!border-[#d8cceb] hover:!text-white">
              Lacak pesanan
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

