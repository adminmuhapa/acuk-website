"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Users, Wallet, TrendingUp, ArrowRight, Package, Plus } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import { formatRupiah, formatDateShort } from "@/lib/data";
import { summarizeIncome } from "@/lib/income";
import IncomeFormModal, { emptyIncomeDraft, type IncomeDraft } from "@/components/admin/IncomeFormModal";

export default function AdminDashboard() {
  const orders = useStore((s) => s.orders);
  const customers = useStore((s) => s.customers);
  const invoices = useStore((s) => s.invoices);
  const receipts = useStore((s) => s.receipts);
  const payments = useStore((s) => s.payments);
  const portfolio = useStore((s) => s.portfolio);
  const brand = useStore((s) => s.settings.brand) || "ACUK";

  const [addOpen, setAddOpen] = useState(false);
  const [draft, setDraft] = useState<IncomeDraft>(() => emptyIncomeDraft());

  const income = summarizeIncome(invoices, receipts, payments);
  const pending = orders.filter((o) => o.progress < 100).length;
  const completed = orders.filter((o) => o.progress >= 100).length;
  const recent = [...orders].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)).slice(0, 5);

  function startAdd() {
    setDraft(emptyIncomeDraft());
    setAddOpen(true);
  }

  function saveIncome(d: IncomeDraft) {
    setStore({
      payments: [
        {
          id: uid("pay"),
          order_code: d.order_code,
          amount: d.amount,
          method: d.method,
          paid_at: d.paid_at,
          notes: d.notes,
        },
        ...payments,
      ],
    });
    setAddOpen(false);
  }

  const stats = [
    { label: "Total Pesanan", value: orders.length, note: `${pending} aktif`, icon: ShoppingBag, color: "bg-[#f8ecf1] text-[#862543]" },
    { label: "Pelanggan", value: customers.length, note: "terdaftar", icon: Users, color: "bg-[#fbf3f6] text-[#a77bce]" },
    { label: "Pemasukan", value: formatRupiah(income.total), note: "gabungan web + offline", icon: Wallet, color: "bg-[#f2f8f4] text-[#6a9a7b]" },
    { label: "Selesai", value: completed, note: `dari ${orders.length} pesanan`, icon: TrendingUp, color: "bg-[#fbf7f0] text-[#b08a5a]" },
  ];

  return (
    <AdminShell
      title="Dashboard"
      action={
        <button onClick={startAdd} className="btn-primary !py-2.5 !px-3.5 sm:!px-4 text-xs">
          <Plus size={14} /> <span className="hidden md:inline">Tambah Pemasukan Manual</span><span className="md:hidden">Pemasukan</span>
        </button>
      }
    >
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 sm:gap-3">
                <p className="text-[11px] sm:text-sm text-[#6a6368] leading-snug">{s.label}</p>
                <div className={`w-8 h-8 sm:w-11 sm:h-11 shrink-0 rounded-full flex items-center justify-center ${s.color}`}>
                  <Icon size={16} className="sm:hidden" />
                  <Icon size={20} className="hidden sm:block" />
                </div>
              </div>
              <p className="mt-1.5 sm:mt-2 text-base sm:text-2xl font-semibold text-[#29272c] font-display tracking-tight leading-snug break-words">{s.value}</p>
              <p className="mt-1 text-[11px] sm:text-xs text-[#9a9298]">{s.note}</p>
            </div>
          );
        })}
      </div>

      <div className="grid xl:grid-cols-3 gap-5 sm:gap-6 mt-5 sm:mt-6">
        <div className="card xl:col-span-2">
          <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl text-[#29272c]">Pesanan Terbaru</h2>
              <p className="text-sm text-[#8b8288] mt-1">Pantau pesanan yang masuk</p>
            </div>
            <Link href="/admin/orders" className="text-sm text-[#862543] font-medium hover:underline inline-flex items-center gap-1">
              Lihat semua <ArrowRight size={14} />
            </Link>
          </div>
          <div className="table-wrap">
            <table className="table-stack">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Layanan</th>
                  <th>Status</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((o) => (
                  <tr key={o.id}>
                    <td data-label="Order ID" className="font-medium text-[#29272c]">{o.order_code}</td>
                    <td data-label="Customer">{o.customer_name}</td>
                    <td data-label="Layanan" className="text-[#6a6368]">{o.service}</td>
                    <td data-label="Status">
                      <span className={`badge ${o.progress >= 100 ? "badge-green" : o.progress >= 50 ? "badge-gold" : "badge-pink"}`}>
                        {o.status}
                      </span>
                    </td>
                    <td data-label="Total" className="font-medium">{formatRupiah(o.total)}</td>
                  </tr>
                ))}
                {recent.length === 0 && (
                  <tr><td colSpan={5} className="text-center text-[#8b8288] py-10">Belum ada pesanan.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <h2 className="font-display text-xl text-[#29272c]">Ringkasan</h2>
          <p className="text-sm text-[#8b8288] mt-1">Snapshot bisnis {brand}</p>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between gap-3 py-3 border-b border-[#eadfe4]">
              <span className="text-sm text-[#6a6368]">Pemasukan web</span>
              <span className="font-semibold text-[#29272c] text-right">{formatRupiah(income.web)}</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 border-b border-[#eadfe4]">
              <span className="text-sm text-[#6a6368]">Pemasukan manual</span>
              <span className="font-semibold text-[#29272c] text-right">{formatRupiah(income.manual)}</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 border-b border-[#eadfe4]">
              <span className="text-sm text-[#6a6368]">Portfolio</span>
              <span className="font-semibold text-[#29272c]">{portfolio.length} karya</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 border-b border-[#eadfe4]">
              <span className="text-sm text-[#6a6368]">Invoice belum lunas</span>
              <span className="font-semibold text-[#862543]">{invoices.filter((i) => i.status !== "Lunas").length}</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-3 border-b border-[#eadfe4]">
              <span className="text-sm text-[#6a6368]">Order aktif</span>
              <span className="font-semibold text-[#29272c]">{pending}</span>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <span className="text-sm text-[#6a6368]">Total tagihan</span>
              <span className="font-semibold text-[#29272c]">{formatRupiah(invoices.reduce((s, i) => s + i.total, 0))}</span>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <button onClick={startAdd} className="btn-outline !py-2.5 !px-4 text-xs justify-center">
              <Plus size={14} /> Tambah Pemasukan Manual
            </button>
            <Link href="/admin/incomes" className="text-sm text-[#862543] font-medium hover:underline inline-flex items-center justify-center gap-1.5">
              Kelola pemasukan manual <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-6 p-4 bg-[#fbf7f9] rounded-[22px] border border-[#eadfe4]">
            <p className="text-sm font-medium text-[#29272c] flex items-center gap-2"><Package size={16} className="text-[#b07a8c]" /> Tips</p>
            <p className="text-xs text-[#6a6368] mt-2 leading-6">
              Gunakan menu <b>Orders</b> untuk update progres, lalu customer bisa melacak pesanan lewat halaman <b>/track</b>.
            </p>
          </div>
        </div>
      </div>

      <IncomeFormModal
        open={addOpen}
        editing={false}
        initial={draft}
        onClose={() => setAddOpen(false)}
        onSave={saveIncome}
      />
    </AdminShell>
  );
}
