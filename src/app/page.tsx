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
  const brand = settings.brand || "ACUK";
  const tagline =
    (settings.tagline || "").trim().replace(/\.+$/, "") || "Show Your Personality With Your Fashion Choice";
  const taglineWords = tagline.split(/\s+/).filter(Boolean);
  const withIndex = taglineWords.findIndex((w) => w.toLowerCase() === "with");
  let taglineLead = tagline;
  let taglineTail = "";
  if (withIndex > 0 && withIndex < taglineWords.length - 1) {
    taglineLead = taglineWords.slice(0, withIndex).join(" ");
    taglineTail = taglineWords.slice(withIndex).join(" ");
  } else if (taglineWords.length >= 4) {
    taglineLead = taglineWords.slice(0, -2).join(" ");
    taglineTail = taglineWords.slice(-2).join(" ");
  }
  const wa = settings.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(`Halo ${brand}, saya ingin konsultasi/pesan busana custom.`)}`;
  const featured = (portfolioItems.filter((p) => p.featured).length ? portfolioItems.filter((p) => p.featured) : portfolioItems).slice(0, 3);
  const show = fashionShows[0];

  return (
    <PublicShell settings={settings}>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f9f3f5]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#f0e2e7]/50 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-[#f3e7eb]/70 blur-3xl" />
        </div>
        <div className="container-shell grid lg:grid-cols-2 gap-8 lg:gap-10 items-center min-h-0 lg:min-h-[calc(100vh-90px)] py-10 md:py-16 relative">
          <div className="max-w-xl">
            <p className="eyebrow">Custom Fashion & Tailoring</p>
            <h1 className="font-display text-[40px] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.06] sm:leading-[1.02] mt-4 sm:mt-5 text-[#29272c]">
              {taglineLead}
              {taglineTail && <span className="block text-[#862543] italic">{taglineTail}.</span>}
            </h1>
            <p className="mt-5 sm:mt-7 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-[#6a6368] max-w-lg">
              {brand} menghadirkan busana custom yang dibuat dengan detail, rasa, dan keanggunan —
              untuk setiap momen berharga Anda.
            </p>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary">
                Konsultasi via WhatsApp <ArrowRight size={16} />
              </a>
              <Link href="/portfolio" className="btn-outline">
                Lihat Portfolio
              </Link>
            </div>
            <div className="mt-10 sm:mt-14 grid grid-cols-3 gap-3 sm:flex sm:gap-10">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#862543]">Custom</p>
                <p className="text-[10px] sm:text-xs tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#6a6368] mt-1">Dibuat khusus</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#862543]">Detail</p>
                <p className="text-[10px] sm:text-xs tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#6a6368] mt-1">Setiap jahitan</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#862543]">Elegan</p>
                <p className="text-[10px] sm:text-xs tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#6a6368] mt-1">Di setiap momen</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] max-h-[440px] sm:max-h-none rounded-[40px] sm:rounded-[56px] overflow-hidden border-[5px] sm:border-[6px] border-white bg-[#f0e2e7] shadow-[0_30px_60px_-30px_rgba(134,37,67,0.45)]">
              <Image
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1400&auto=format&fit=crop"
                alt={`${brand} fashion`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -left-6 bottom-10 bg-white/95 backdrop-blur rounded-[28px] border border-[#f1e4e9] p-5 shadow-[0_24px_50px_-24px_rgba(134,37,67,0.4)] max-w-[240px] hidden md:block">
              <p className="font-display text-xl text-[#29272c] leading-snug">"Busana yang mencerminkan dirimu."</p>
              <p className="text-xs tracking-[0.14em] uppercase text-[#862543] mt-3">— {brand}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-pad bg-white">
        <div className="container-shell grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div className="relative">
            <div className="aspect-[4/5] max-h-[440px] sm:max-h-none relative rounded-[36px] sm:rounded-[40px] overflow-hidden border-[5px] sm:border-[6px] border-white bg-[#f7eaef] shadow-[0_30px_60px_-30px_rgba(134,37,67,0.4)]">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop"
                alt={`Proses desain ${brand}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative z-10 -mt-9 mr-4 ml-auto w-fit md:absolute md:-bottom-6 md:right-8 md:mr-0 md:mt-0 bg-white rounded-[24px] sm:rounded-[28px] border border-[#f1e4e9] px-6 py-4 md:px-8 md:py-6 shadow-[0_24px_50px_-24px_rgba(134,37,67,0.38)]">
              <p className="font-display text-xl sm:text-2xl text-[#862543]">Made with love</p>
              <p className="text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#6a6368] mt-1">& attention to detail</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">Tentang {brand}</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mt-3 sm:mt-4 text-[#29272c]">
              Lebih dari sekadar busana, ini tentang <span className="italic text-[#862543]">karaktermu.</span>
            </h2>
            <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368]">
              {settings.about_short}
            </p>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368]">
              Setiap karya dibuat melalui proses yang personal — dari konsultasi, pemilihan bahan, hingga
              jahitan akhir — supaya kamu mendapatkan busana yang nyaman, pas, dan percaya diri memakainya.
            </p>
            <Link href="/about" className="btn-outline mt-7 sm:mt-9">
              Kenali {brand} lebih dekat <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="section-pad bg-[#fbf7f9]">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
            <SectionHeading
              align="left"
              eyebrow="Portfolio"
              title={`Karya pilihan ${brand}`}
              desc="Setiap desain dibuat khusus untuk menghadirkan versi terbaik dari dirimu."
            />
            <Link href="/portfolio" className="btn-outline shrink-0 w-fit">Lihat semua</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-7">
            {featured.map((item) => (
              <Link key={item.id} href="/portfolio" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#f0e2e7] rounded-[24px] sm:rounded-[36px] border-[3px] sm:border-[5px] border-white shadow-[0_22px_45px_-26px_rgba(134,37,67,0.42)]">
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#29272c]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="mt-3 sm:mt-4 text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-[#862543] font-semibold">{item.category}</p>
                <h3 className="font-display text-lg sm:text-2xl mt-1.5 sm:mt-2 text-[#29272c] group-hover:text-[#862543] transition-colors">{item.name}</h3>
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
            title={`Apa yang bisa ${brand} buat untukmu`}
            desc="Dari konsultasi desain hingga jahitan akhir, semuanya dikerjakan dengan perhatian pada detail."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-14">
            {services.map((s) => (
              <div key={s.id} className="card card-hover p-6 sm:p-7">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center">
                  {iconMap[s.icon] || <Sparkles size={22} />}
                </div>
                <h3 className="font-display text-xl sm:text-2xl mt-4 sm:mt-5 text-[#29272c]">{s.name}</h3>
                <p className="mt-2.5 sm:mt-3 text-sm leading-7 text-[#6a6368]">{s.description}</p>
                <p className="mt-4 sm:mt-5 text-[11px] sm:text-xs tracking-[0.08em] uppercase text-[#862543] font-semibold">{s.price_note}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-9 sm:mt-12">
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary">
              Diskusikan kebutuhanmu <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FASHION SHOW HIGHLIGHT */}
      {show && (
        <section className="section-pad bg-[#f9f3f5]">
          <div className="container-shell grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative aspect-[5/4] rounded-[32px] sm:rounded-[40px] overflow-hidden border-[5px] sm:border-[6px] border-white bg-[#f0e2e7] shadow-[0_30px_60px_-30px_rgba(134,37,67,0.4)]">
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
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mt-3 sm:mt-4 text-[#29272c]">
                Karya yang pernah tampil di panggung.
              </h2>
              <p className="mt-4 sm:mt-6 text-[#862543] font-semibold">{show.title}</p>
              <p className="mt-2 text-sm sm:text-base leading-7 sm:leading-8 text-[#6a6368]">{show.description}</p>
              <div className="mt-5 sm:mt-6 flex flex-col gap-2.5 sm:gap-3 text-xs sm:text-sm text-[#6a6368]">
                <span className="flex items-start gap-2.5 sm:gap-3"><MapPin size={16} className="text-[#b07a8c] mt-0.5 shrink-0" /> {show.event} — {show.location}</span>
                {show.date && (
                  <span className="flex items-center gap-2.5 sm:gap-3"><Clock size={16} className="text-[#b07a8c] shrink-0" /> {new Date(show.date).toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</span>
                )}
              </div>
              <Link href="/fashion-show" className="btn-outline mt-7 sm:mt-9">
                Lihat dokumentasi <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="pb-16 sm:pb-24 pt-0 sm:pt-2 bg-transparent">
        <div className="container-shell">
          <div className="relative bg-[#29272c] rounded-[36px] sm:rounded-[48px] md:rounded-[56px] overflow-hidden px-5 py-14 sm:px-6 sm:py-20 md:py-24 shadow-[0_32px_65px_-32px_rgba(41,39,44,0.6)]">
            <div className="absolute inset-0 opacity-25" style={{backgroundImage: "radial-gradient(circle at 18% 45%, #862543 0, transparent 40%), radial-gradient(circle at 82% 25%, #a77bce 0, transparent 35%)"}} />
            <div className="relative text-center max-w-3xl mx-auto">
              <p className="eyebrow !bg-white/10 !border-white/15 !text-[#f0d9e1]">Mulai dari ide kecil</p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight mt-3 sm:mt-5 text-white">
                Punya ide busana impian? <span className="italic text-[#e8c6d1]">Mari wujudkan.</span>
              </h2>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base text-[#ded7da] leading-7 sm:leading-8">
                Ceritakan kebutuhanmu lewat WhatsApp. {brand} akan bantu dari konsultasi desain sampai busana siap dipakai.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary !bg-[#c9829b] !border-[#c9829b] !text-[#29272c] hover:!bg-[#e0a3b7] !shadow-[0_16px_32px_-14px_rgba(201,130,155,0.65)]">
                  Chat WhatsApp <ArrowRight size={16} />
                </a>
                <Link href="/track" className="btn-outline !bg-white/5 !border-white/20 !text-[#f4eff1] hover:!border-[#e8c6d1] hover:!text-white hover:!bg-white/10">
                  Lacak pesanan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

