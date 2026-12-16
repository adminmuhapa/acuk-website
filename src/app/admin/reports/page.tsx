"use client";

import AdminShell from "@/components/admin/AdminShell";
import { useStore } from "@/lib/admin-store";
import { formatRupiah } from "@/lib/data";
import { BarChart3, Wallet, TrendingUp, ReceiptText } from "lucide-react";

export default function AdminReports() {
  const orders = useStore((s) => s.orders);
  const invoices = useStore((s) => s.invoices);
  const receipts = useStore((s) => s.receipts);

  const totalRevenue = receipts.reduce((s, r) => s + (r.amount || 0), 0);
  const totalBilled = invoices.reduce((s, i) => s + (i.total || 0), 0);
  const totalUnpaid = invoices.reduce((s, i) => s + Math.max(0, (i.total || 0) - (i.paid || 0)), 0);
  const completed = orders.filter((o) => o.progress >= 100).length;

  // group by month (YYYY-MM) from receipts
  const byMonth: Record<string, { month: string; received: number; count: number }> = {};
  receipts.forEach((r) => {
    const m = (r.paid_at || "").slice(0, 7) || "unknown";
    if (!byMonth[m]) byMonth[m] = { month: m, received: 0, count: 0 };
    byMonth[m].received += r.amount || 0;
    byMonth[m].count += 1;
  });
  // also include months from orders with no receipts
  orders.forEach((o) => {
    const m = (o.created_at || "").slice(0, 7);
    if (m && !byMonth[m]) byMonth[m] = { month: m, received: 0, count: 0 };
  });
  const months = Object.values(byMonth).sort((a, b) => b.month.localeCompare(a.month));

  function monthLabel(m: string) {
    if (!m || m === "unknown") return "-";
    const [y, mo] = m.split("-");
    const d = new Date(Number(y), Number(mo) - 1, 1);
    return d.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  }

  const max = Math.max(1, ...months.map((m) => m.received));

  const stats = [
    { label: "Total Pemasukan", value: formatRupiah(totalRevenue), icon: Wallet, note: "Dari kwitansi" },
    { label: "Total Tagihan", value: formatRupiah(totalBilled), icon: ReceiptText, note: `${invoices.length} invoice` },
    { label: "Belum Dibayar", value: formatRupiah(totalUnpaid), icon: TrendingUp, note: "Piutang" },
    { label: "Order Selesai", value: String(completed), icon: BarChart3, note: `dari ${orders.length} order` },
  ];

  return (
    <AdminShell title="Laporan & Pemasukan">
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 sm:gap-3">
                <p className="text-[11px] sm:text-sm text-[#6a6368] leading-snug">{s.label}</p>
                <div className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center">
                  <Icon size={16} className="sm:hidden" />
                  <Icon size={20} className="hidden sm:block" />
                </div>
              </div>
              <p className="mt-1.5 sm:mt-2 text-base sm:text-2xl font-semibold text-[#29272c] font-display leading-snug break-words">{s.value}</p>
              <p className="mt-1 text-[11px] sm:text-xs text-[#8b8288]">{s.note}</p>
            </div>
          );
        })}
      </div>

      <div className="grid xl:grid-cols-2 gap-5 sm:gap-6 mt-5 sm:mt-6">
        <div className="card p-5 sm:p-6">
          <h2 className="font-display text-xl text-[#29272c]">Pemasukan per Bulan</h2>
          <p className="text-sm text-[#8b8288] mt-1">Berdasarkan data kwitansi</p>
          <div className="mt-6 space-y-4">
            {months.map((m) => (
              <div key={m.month}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-[#3f3b42]">{monthLabel(m.month)}</span>
                  <span className="font-medium text-[#29272c]">{formatRupiah(m.received)}</span>
                </div>
                <div className="h-2.5 bg-[#f1e0e5] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#c9829b] to-[#862543] rounded-full" style={{ width: `${(m.received / max) * 100}%` }} />
                </div>
                <p className="text-[11px] text-[#9a9298] mt-1">{m.count} transaksi</p>
              </div>
            ))}
            {months.length === 0 && <p className="text-sm text-[#8b8288]">Belum ada data.</p>}
          </div>
        </div>

        <div className="card">
          <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4]">
            <h2 className="font-display text-xl text-[#29272c]">Rekap Bulanan</h2>
            <p className="text-sm text-[#8b8288] mt-1">Ringkasan transaksi per bulan</p>
          </div>
          <div className="table-wrap">
            <table className="table-stack">
              <thead><tr><th>Bulan</th><th>Transaksi</th><th>Pemasukan</th></tr></thead>
              <tbody>
                {months.map((m) => (
                  <tr key={m.month}>
                    <td data-label="Bulan" className="font-medium text-[#29272c]">{monthLabel(m.month)}</td>
                    <td data-label="Transaksi">{m.count}</td>
                    <td data-label="Pemasukan" className="font-medium text-[#862543]">{formatRupiah(m.received)}</td>
                  </tr>
                ))}
                {months.length === 0 && <tr><td colSpan={3} className="text-center py-10 text-[#8b8288]">Belum ada data.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
