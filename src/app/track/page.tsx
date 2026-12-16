"use client";

import { useState } from "react";
import { Search, Package, Clock, CheckCircle2, Circle, Loader2 } from "lucide-react";
import PublicShell from "@/components/PublicShell";
import { formatDate, formatDateShort, formatRupiah } from "@/lib/data";
import { ORDER_STATUSES, type Order, type OrderProgress } from "@/lib/types";
import { lookupOrder } from "@/lib/track";

export default function TrackPage() {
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
    <PublicShell>
      <section className="section-pad bg-[#f5f1f8]">
        <div className="container-shell max-w-3xl">
          <p className="eyebrow">Lacak Pesanan</p>
          <h1 className="font-display text-5xl md:text-6xl leading-tight mt-4 text-[#2b2433]">
            Cek progres <span className="italic text-[#6d4f82]">pesananmu.</span>
          </h1>
          <p className="mt-5 text-[#6e6475] leading-7 max-w-xl">
            Masukkan kode pesanan (contoh: <span className="font-medium text-[#2b2433]">ACK-2026-001</span>) untuk melihat status pengerjaan.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a93a0]" />
              <input
                className="input !pl-11 !py-4"
                placeholder="Masukkan Order ID, mis. ACK-2026-001"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary justify-center !py-4">
              {loading ? <Loader2 size={16} className="animate-spin" /> : null} {loading ? "Mencari..." : "Lacak"}
            </button>
          </form>
          <p className="mt-3 text-xs text-[#8a8291]">Coba demo: ACK-2026-001, ACK-2026-002, ACK-2026-003</p>
        </div>
      </section>

      <section className="section-pad bg-white min-h-[320px]">
        <div className="container-shell max-w-4xl">
          {loading && (
            <div className="text-center py-10 text-[#8a8291]">
              <Loader2 size={36} className="mx-auto text-[#b79ac8] mb-4 animate-spin" />
              <p>Mencari data pesanan...</p>
            </div>
          )}

          {notFound && !loading && (
            <div className="card p-8 text-center">
              <p className="font-display text-2xl text-[#2b2433]">Pesanan tidak ditemukan</p>
              <p className="mt-2 text-[#6e6475]">Pastikan kode pesanan benar. Jika butuh bantuan, hubungi ACUK via WhatsApp.</p>
            </div>
          )}

          {order && !loading && (
            <div className="space-y-8">
              <div className="card p-7 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div>
                    <p className="eyebrow">Detail Pesanan</p>
                    <h2 className="font-display text-3xl mt-3 text-[#2b2433]">{order.order_code}</h2>
                    <p className="mt-2 text-[#6e6475]">{order.service} — {order.customer_name}</p>
                  </div>
                  <span className={`badge ${order.progress === 100 ? "badge-green" : "badge-pink"} self-start`}>
                    {order.status}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
                  <div className="bg-[#f8f6fa] border border-[#ece7f0] rounded p-4">
                    <p className="text-xs uppercase tracking-[0.1em] text-[#8a8291]">Tanggal Pesan</p>
                    <p className="mt-2 font-medium text-[#2b2433]">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="bg-[#f8f6fa] border border-[#ece7f0] rounded p-4">
                    <p className="text-xs uppercase tracking-[0.1em] text-[#8a8291]">Estimasi Selesai</p>
                    <p className="mt-2 font-medium text-[#2b2433]">{order.estimated_done ? formatDate(order.estimated_done) : "-"}</p>
                  </div>
                  <div className="bg-[#f8f6fa] border border-[#ece7f0] rounded p-4">
                    <p className="text-xs uppercase tracking-[0.1em] text-[#8a8291]">Total</p>
                    <p className="mt-2 font-medium text-[#2b2433]">{formatRupiah(order.total)}</p>
                  </div>
                  <div className="bg-[#f8f6fa] border border-[#ece7f0] rounded p-4">
                    <p className="text-xs uppercase tracking-[0.1em] text-[#8a8291]">Sisa Pembayaran</p>
                    <p className="mt-2 font-medium text-[#2b2433]">{formatRupiah(Math.max(0, order.total - order.paid))}</p>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <p className="text-sm font-semibold text-[#2b2433] flex items-center gap-2"><Package size={16} className="text-[#9a86ab]" /> Progres pengerjaan</p>
                    <p className="text-sm font-semibold text-[#6d4f82]">{order.progress}%</p>
                  </div>
                  <div className="h-3 bg-[#ece6f1] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#b79ac8] to-[#6d4f82] rounded-full transition-all" style={{ width: `${order.progress}%` }} />
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#faf8fc] border border-[#ece7f0] rounded text-sm text-[#6e6475]">
                  <span className="font-semibold text-[#2b2433]">Catatan pesanan:</span> {order.description}
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <div className="card p-7">
                  <h3 className="font-display text-2xl text-[#2b2433]">Tahapan</h3>
                  <div className="mt-6 space-y-0">
                    {ORDER_STATUSES.map((s, idx) => {
                      const done = idx <= currentIndex;
                      const current = idx === currentIndex;
                      return (
                        <div key={s} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-[#6d4f82] text-white" : "bg-[#ece6f1] text-[#c9b8ba]"}`}>
                              {done ? <CheckCircle2 size={15} /> : <Circle size={14} />}
                            </div>
                            {idx < ORDER_STATUSES.length - 1 && <div className={`w-px flex-1 min-h-[18px] ${idx < currentIndex ? "bg-[#b79ac8]" : "bg-[#e7e1ec]"}`} />}
                          </div>
                          <div className={`pb-5 ${current ? "text-[#6d4f82] font-semibold" : done ? "text-[#2b2433]" : "text-[#b5aebc]"}`}>
                            <p className="text-sm leading-7 -mt-0.5">{s}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="card p-7">
                  <h3 className="font-display text-2xl text-[#2b2433]">Riwayat Update</h3>
                  <div className="mt-6 space-y-5">
                    {timeline.length === 0 && <p className="text-sm text-[#8a8291]">Belum ada riwayat.</p>}
                    {timeline.map((t) => (
                      <div key={t.id} className="flex gap-4">
                        <div className="w-9 h-9 rounded-full bg-[#f3eef7] text-[#6d4f82] flex items-center justify-center shrink-0">
                          <Clock size={15} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#2b2433]">{t.status}</p>
                          <p className="text-sm text-[#6e6475] mt-0.5">{t.note}</p>
                          <p className="text-xs text-[#9a93a0] mt-1">{formatDateShort(t.created_at)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!order && !notFound && !loading && !searched && (
            <div className="text-center py-10 text-[#8a8291]">
              <Package size={40} className="mx-auto text-[#d8d0df] mb-4" />
              <p>Masukkan kode pesanan untuk melihat progres.</p>
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
