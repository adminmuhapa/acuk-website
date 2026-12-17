"use client";

import { useMemo } from "react";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { useStore } from "@/lib/admin-store";
import { formatRupiah } from "@/lib/data";
import { summarizeIncome } from "@/lib/income";
import { BarChart3, Wallet, TrendingUp, ReceiptText, Coins, Plus } from "lucide-react";

export default function AdminReports() {
  const orders = useStore((s) => s.orders);
  const invoices = useStore((s) => s.invoices);
  const receipts = useStore((s) => s.receipts);
  const payments = useStore((s) => s.payments);

  const income = useMemo(
    () => summarizeIncome(invoices, receipts, payments),
    [invoices, receipts, payments]
  );
  const months = income.months;

  const totalBilled = invoices.reduce((s, i) => s + (i.total || 0), 0);
  const totalUnpaid = invoices.reduce((s, i) => s + Math.max(0, (i.total || 0) - (i.paid || 0)), 0);
  const completed = orders.filter((o) => o.progress >= 100).length;

  function monthLabel(m: string) {
    if (!m || m === "unknown") return "-";
    const [y, mo] = m.split("-");
    const d = new Date(Number(y), Number(mo) - 1, 1);
    return d.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  }

  const max = Math.max(1, ...months.map((m) => m.total));

  const stats = [
    { label: "Total Pemasukan", value: formatRupiah(income.total), icon: Wallet, note: "Gabungan web + manual" },
    { label: "Pemasukan Web", value: formatRupiah(income.web), icon: ReceiptText, note: "Invoice & kwitansi" },
    { label: "Pemasukan Manual", value: formatRupiah(income.manual), icon: Coins, note: `${payments.length} entri offline` },
    { label: "Total Tagihan", value: formatRupiah(totalBilled), icon: ReceiptText, note: `${invoices.length} invoice` },
    { label: "Belum Dibayar", value: formatRupiah(totalUnpaid), icon: TrendingUp, note: "Piutang" },
    { label: "Order Selesai", value: String(completed), icon: BarChart3, note: `dari ${orders.length} order` },
  ];

  return (
    <AdminShell
      title="Laporan & Pemasukan"
      action={
        <Link href="/pepehcantik/incomes" className="btn-primary !py-2.5 !px-3.5 sm:!px-4 text-xs">
          <Plus size={14} /> <span className="hidden sm:inline">Tambah Pemasukan</span><span className="sm:hidden">Pemasukan</span>
        </Link>
      }
    >
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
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
          <p className="text-sm text-[#8b8288] mt-1">Gabungan pemasukan web (invoice & kwitansi) dan manual/offline</p>
          <div className="mt-6 space-y-4">
            {months.map((m) => (
              <div key={m.month}>
                <div className="flex items-center justify-between gap-3 text-sm mb-2">
                  <span className="text-[#3f3b42]">{monthLabel(m.month)}</span>
                  <span className="font-medium text-[#29272c]">{formatRupiah(m.total)}</span>
                </div>
                <div className="h-2.5 bg-[#f1e0e5] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#c9829b] to-[#862543] rounded-full" style={{ width: `${(m.total / max) * 100}%` }} />
                </div>
                <p className="text-[11px] text-[#9a9298] mt-1">
                  {m.count} transaksi · Web {formatRupiah(m.web)} · Manual {formatRupiah(m.manual)}
                </p>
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
              <thead><tr><th>Bulan</th><th>Transaksi</th><th>Web</th><th>Manual</th><th>Total</th></tr></thead>
              <tbody>
                {months.map((m) => (
                  <tr key={m.month}>
                    <td data-label="Bulan" className="font-medium text-[#29272c]">{monthLabel(m.month)}</td>
                    <td data-label="Transaksi">{m.count}</td>
                    <td data-label="Web">{formatRupiah(m.web)}</td>
                    <td data-label="Manual">{formatRupiah(m.manual)}</td>
                    <td data-label="Total" className="font-medium text-[#862543]">{formatRupiah(m.total)}</td>
                  </tr>
                ))}
                {months.length === 0 && <tr><td colSpan={5} className="text-center py-10 text-[#8b8288]">Belum ada data.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
