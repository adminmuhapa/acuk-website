"use client";

import { useState } from "react";
import { Search, Package, Clock, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { formatDate, formatDateShort, formatRupiah } from "@/lib/data";
import { ORDER_STATUSES, type Order, type OrderProgress } from "@/lib/types";
import { lookupOrder } from "@/lib/track";
import { fillTemplate, type ContentKey, type SiteContent } from "@/lib/site-content";

export default function TrackClient({ brand, content }: { brand: string; content: SiteContent }) {
  const brandName = brand || "ACUK";
  const t = (key: ContentKey, vars: Record<string, string> = {}) =>
    fillTemplate(content[key], { brand: brandName, ...vars });
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [timeline, setTimeline] = useState<OrderProgress[]>([]);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = code.trim();
    if (!q) return;
    setLoading(true);
    setNotFound(false);
    setOrder(null);
    setTimeline([]);
    setSearched(true);
    const result = await lookupOrder(q);
    if (result) {
      setOrder(result.order);
      setTimeline(
        [...result.progress].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
      );
    } else {
      setNotFound(true);
    }
    setLoading(false);
  }

  const currentIndex = order ? ORDER_STATUSES.indexOf(order.status) : -1;

  return (
    <>
      <section className="section-pad bg-[#f9f3f5]">
        <div className="container-shell max-w-3xl">
          <p className="eyebrow">{t("track.eyebrow")}</p>
          <h1 className="font-display text-[38px] sm:text-5xl md:text-6xl leading-[1.08] sm:leading-tight mt-3 sm:mt-4 text-[#29272c]">
            {t("track.titleLead")} <span className="italic text-[#862543]">{t("track.titleItalic")}</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#6a6368] leading-7 max-w-xl">
            {t("track.desc")}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a9298]" />
              <input
                className="input !pl-11 !py-3.5 sm:!py-4"
                placeholder={t("track.placeholder")}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary justify-center !py-3.5 sm:!py-4">
              {loading ? <Loader2 size={16} className="animate-spin" /> : null} {loading ? t("track.searching") : t("track.searchButton")}
            </button>
          </form>
          <p className="mt-3 text-[11px] sm:text-xs text-[#8b8288]">{t("track.demoHint")}</p>
        </div>
      </section>

      <section className="section-pad bg-white min-h-[320px]">
        <div className="container-shell max-w-4xl">
          {loading && (
            <div className="text-center py-10 text-[#8b8288]">
              <Loader2 size={36} className="mx-auto text-[#c9829b] mb-4 animate-spin" />
              <p>{t("track.loading")}</p>
            </div>
          )}

          {notFound && !loading && (
            <div className="card p-8 text-center">
              <p className="font-display text-2xl text-[#29272c]">{t("track.notFoundTitle")}</p>
              <p className="mt-2 text-[#6a6368]">{t("track.notFoundDesc")}</p>
            </div>
          )}

          {order && !loading && (
            <div className="space-y-5 sm:space-y-8">
              <div className="card p-5 sm:p-7 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 sm:gap-6">
                  <div className="min-w-0">
                    <p className="eyebrow">{t("track.detailEyebrow")}</p>
                    <h2 className="font-display text-2xl sm:text-3xl mt-2.5 sm:mt-3 text-[#29272c] break-words">{order.order_code}</h2>
                    <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-[#6a6368]">{order.service} — {order.customer_name}</p>
                  </div>
                  <span className={`badge ${order.progress === 100 ? "badge-green" : "badge-pink"} self-start`}>
                    {order.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-6 sm:mt-8">
                  <div className="bg-[#fbf7f9] border border-[#f1e4e9] rounded-[20px] sm:rounded-[24px] p-3.5 sm:p-4 shadow-[0_12px_28px_-24px_rgba(134,37,67,0.35)]">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-[0.1em] text-[#8b8288]">{t("track.labelOrderDate")}</p>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-base font-medium text-[#29272c]">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="bg-[#fbf7f9] border border-[#f1e4e9] rounded-[20px] sm:rounded-[24px] p-3.5 sm:p-4 shadow-[0_12px_28px_-24px_rgba(134,37,67,0.35)]">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-[0.1em] text-[#8b8288]">{t("track.labelEstDone")}</p>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-base font-medium text-[#29272c]">{order.estimated_done ? formatDate(order.estimated_done) : "-"}</p>
                  </div>
                  <div className="bg-[#fbf7f9] border border-[#f1e4e9] rounded-[20px] sm:rounded-[24px] p-3.5 sm:p-4 shadow-[0_12px_28px_-24px_rgba(134,37,67,0.35)]">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-[0.1em] text-[#8b8288]">{t("track.labelTotal")}</p>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-base font-medium text-[#29272c] break-words">{formatRupiah(order.total)}</p>
                  </div>
                  <div className="bg-[#fbf7f9] border border-[#f1e4e9] rounded-[20px] sm:rounded-[24px] p-3.5 sm:p-4 shadow-[0_12px_28px_-24px_rgba(134,37,67,0.35)]">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-[0.1em] text-[#8b8288]">{t("track.labelRemaining")}</p>
                    <p className="mt-1.5 sm:mt-2 text-xs sm:text-base font-medium text-[#29272c] break-words">{formatRupiah(Math.max(0, order.total - order.paid))}</p>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <p className="text-sm font-semibold text-[#29272c] flex items-center gap-2"><Package size={16} className="text-[#b07a8c]" /> {t("track.progressTitle")}</p>
                    <p className="text-sm font-semibold text-[#862543]">{order.progress}%</p>
                  </div>
                  <div className="h-3 bg-[#f1e0e5] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#c9829b] to-[#862543] rounded-full transition-all" style={{ width: `${order.progress}%` }} />
                  </div>
                </div>

                <div className="mt-5 sm:mt-6 p-3.5 sm:p-4 bg-[#fdfafb] border border-[#f1e4e9] rounded-[20px] sm:rounded-[24px] text-xs sm:text-sm text-[#6a6368]">
                  <span className="font-semibold text-[#29272c]">{t("track.noteLabel")}</span> {order.description}
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-5 sm:gap-8">
                <div className="card p-5 sm:p-7">
                  <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{t("track.stagesTitle")}</h3>
                  <div className="mt-5 sm:mt-6 space-y-0">
                    {ORDER_STATUSES.map((s, idx) => {
                      const done = idx <= currentIndex;
                      const current = idx === currentIndex;
                      return (
                        <div key={s} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-[#862543] text-white" : "bg-[#f1e0e5] text-[#c9b8ba]"}`}>
                              {done ? <CheckCircle2 size={15} /> : <Circle size={14} />}
                            </div>
                            {idx < ORDER_STATUSES.length - 1 && <div className={`w-px flex-1 min-h-[18px] ${idx < currentIndex ? "bg-[#c9829b]" : "bg-[#e7dce1]"}`} />}
                          </div>
                          <div className={`pb-5 ${current ? "text-[#862543] font-semibold" : done ? "text-[#29272c]" : "text-[#b3adb1]"}`}>
                            <p className="text-sm leading-7 -mt-0.5">{s}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="card p-5 sm:p-7">
                  <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{t("track.historyTitle")}</h3>
                  <div className="mt-5 sm:mt-6 space-y-4 sm:space-y-5">
                    {timeline.length === 0 && <p className="text-sm text-[#8b8288]">{t("track.noHistory")}</p>}
                    {timeline.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="w-9 h-9 rounded-full bg-[#f8ecf1] text-[#862543] flex items-center justify-center shrink-0">
                          <Clock size={15} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#29272c]">{item.status}</p>
                          <p className="text-sm text-[#6a6368] mt-0.5">{item.note}</p>
                          <p className="text-xs text-[#9a9298] mt-1">{formatDateShort(item.created_at)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!order && !notFound && !loading && !searched && (
            <div className="text-center py-10 text-[#8b8288]">
              <Package size={40} className="mx-auto text-[#ddd3d7] mb-4" />
              <p>{t("track.emptyHint")}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
