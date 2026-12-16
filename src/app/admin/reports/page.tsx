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
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-[#6e6475]">{s.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-[#2b2433] font-display">{s.value}</p>
                  <p className="mt-1 text-xs text-[#8a8291]">{s.note}</p>
                </div>
                <div className="w-11 h-11 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center">
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid xl:grid-cols-2 gap-6 mt-6">
        <div className="card p-6">
          <h2 className="font-display text-xl text-[#2b2433]">Pemasukan per Bulan</h2>
          <p className="text-sm text-[#8a8291] mt-1">Berdasarkan data kwitansi</p>
          <div className="mt-6 space-y-4">
            {months.map((m) => (
              <div key={m.month}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-[#4a4152]">{monthLabel(m.month)}</span>
                  <span className="font-medium text-[#2b2433]">{formatRupiah(m.received)}</span>
                </div>
                <div className="h-2.5 bg-[#ece6f1] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#b79ac8] to-[#6d4f82] rounded-full" style={{ width: `${(m.received / max) * 100}%` }} />
                </div>
                <p className="text-[11px] text-[#9a93a0] mt-1">{m.count} transaksi</p>
              </div>
            ))}
            {months.length === 0 && <p className="text-sm text-[#8a8291]">Belum ada data.</p>}
          </div>
        </div>

        <div className="card">
          <div className="px-6 py-5 border-b border-[#ece7f0]">
            <h2 className="font-display text-xl text-[#2b2433]">Rekap Bulanan</h2>
            <p className="text-sm text-[#8a8291] mt-1">Ringkasan transaksi per bulan</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Bulan</th><th>Transaksi</th><th>Pemasukan</th></tr></thead>
              <tbody>
                {months.map((m) => (
                  <tr key={m.month}>
                    <td className="font-medium text-[#2b2433]">{monthLabel(m.month)}</td>
                    <td>{m.count}</td>
                    <td className="font-medium text-[#6d4f82]">{formatRupiah(m.received)}</td>
                  </tr>
                ))}
                {months.length === 0 && <tr><td colSpan={3} className="text-center py-10 text-[#8a8291]">Belum ada data.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
