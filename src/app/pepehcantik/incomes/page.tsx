"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Wallet, Coins, ReceiptText, ArrowRight, Info } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import { formatRupiah, formatDate } from "@/lib/data";
import type { Payment } from "@/lib/types";
import { summarizeIncome } from "@/lib/income";
import IncomeFormModal, {
  emptyIncomeDraft,
  draftFromPayment,
  type IncomeDraft,
} from "@/components/admin/IncomeFormModal";

export default function AdminIncomes() {
  const payments = useStore((s) => s.payments);
  const invoices = useStore((s) => s.invoices);
  const receipts = useStore((s) => s.receipts);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<IncomeDraft>(() => emptyIncomeDraft());

  const summary = useMemo(
    () => summarizeIncome(invoices, receipts, payments),
    [invoices, receipts, payments]
  );

  const sorted = useMemo(
    () => [...payments].sort((a, b) => (b.paid_at || "").localeCompare(a.paid_at || "")),
    [payments]
  );

  function startAdd() {
    setDraft(emptyIncomeDraft());
    setEditing(null);
    setOpen(true);
  }

  function startEdit(p: Payment) {
    setDraft(draftFromPayment(p));
    setEditing(p.id);
    setOpen(true);
  }

  function save(d: IncomeDraft) {
    const data = {
      order_code: d.order_code,
      amount: d.amount,
      method: d.method,
      paid_at: d.paid_at,
      notes: d.notes,
    };
    if (editing) {
      setStore({ payments: payments.map((p) => (p.id === editing ? { ...p, ...data } : p)) });
    } else {
      setStore({ payments: [{ id: uid("pay"), ...data }, ...payments] });
    }
    setOpen(false);
  }

  function remove(p: Payment) {
    const label = p.notes ? `"${p.notes}"` : "tanpa keterangan";
    if (!confirm(`Hapus pemasukan manual ${label} sebesar ${formatRupiah(p.amount)}?\n\nTotal pemasukan akan berkurang dan data ini tidak bisa dikembalikan.`)) return;
    setStore({ payments: payments.filter((x) => x.id !== p.id) });
  }

  const stats = [
    { label: "Total Pemasukan", value: formatRupiah(summary.total), note: "Gabungan web + manual", icon: Wallet, color: "bg-[#f7e9ee] text-[#862543]" },
    { label: "Pemasukan Web", value: formatRupiah(summary.web), note: "Invoice & kwitansi", icon: ReceiptText, color: "bg-[#f2f8f4] text-[#6a9a7b]" },
    { label: "Pemasukan Manual", value: formatRupiah(summary.manual), note: `${payments.length} entri offline`, icon: Coins, color: "bg-[#fbf7f0] text-[#b08a5a]" },
  ];

  return (
    <AdminShell
      title="Pemasukan"
      action={
        <button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs">
          <Plus size={14} /> Tambah Pemasukan
        </button>
      }
    >
      <div className="grid sm:grid-cols-3 gap-3 sm:gap-5">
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

      <div className="card p-4 sm:p-5 mt-5 sm:mt-6">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0">
            <Info size={17} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#29272c]">Cara perhitungan pemasukan</p>
            <p className="text-xs sm:text-sm text-[#6a6368] leading-6 sm:leading-7 mt-1">
              <b>Pemasukan Web</b> dihitung otomatis dari invoice yang sudah dibayar dan kwitansi
              (tanpa dobel hitung). <b>Pemasukan Manual</b> adalah penjualan atau pemasukan offline
              yang kamu catat di halaman ini. Total Pemasukan = Web + Manual, dan langsung tampil
              di <Link href="/pepehcantik" className="text-[#862543] font-medium hover:underline">Dashboard</Link> serta{" "}
              <Link href="/pepehcantik/reports" className="text-[#862543] font-medium hover:underline">Laporan</Link>.
            </p>
          </div>
        </div>
      </div>

      <div className="card mt-5 sm:mt-6">
        <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-xl text-[#29272c]">Daftar Pemasukan Manual</h2>
            <p className="text-sm text-[#8b8288] mt-1">Penjualan & pemasukan offline yang tercatat. Salah input? Klik <b>Hapus</b> pada barisnya.</p>
          </div>
          <Link href="/pepehcantik/reports" className="text-sm text-[#862543] font-medium hover:underline inline-flex items-center gap-1 w-fit">
            Lihat laporan <ArrowRight size={14} />
          </Link>
        </div>
        <div className="table-wrap">
          <table className="table-stack">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Keterangan</th>
                <th>Metode</th>
                <th>Referensi</th>
                <th>Jumlah</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((p) => (
                <tr key={p.id}>
                  <td data-label="Tanggal" className="text-[#6a6368] whitespace-nowrap">{formatDate(p.paid_at)}</td>
                  <td data-label="Keterangan" className="font-medium text-[#29272c]">{p.notes || "-"}</td>
                  <td data-label="Metode"><span className="badge badge-gray">{p.method || "Tunai"}</span></td>
                  <td data-label="Referensi" className="text-[#6a6368]">{p.order_code || "-"}</td>
                  <td data-label="Jumlah" className="font-medium text-[#862543] whitespace-nowrap">{formatRupiah(p.amount)}</td>
                  <td data-label="Aksi">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => startEdit(p)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#f7e9ee] text-[#862543] hover:bg-[#f1dbe4] transition-colors" title="Edit pemasukan" aria-label="Edit pemasukan"><Pencil size={13} /> Edit</button>
                      <button onClick={() => remove(p)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#fbf1f4] text-[#9b5165] hover:bg-[#f5dfe6] transition-colors" title="Hapus pemasukan" aria-label="Hapus pemasukan"><Trash2 size={13} /> Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
              {sorted.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-[#8b8288]">
                    Belum ada pemasukan manual. Klik <b>Tambah Pemasukan</b> untuk mulai mencatat penjualan offline.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <IncomeFormModal
        open={open}
        editing={!!editing}
        initial={draft}
        onClose={() => setOpen(false)}
        onSave={save}
      />
    </AdminShell>
  );
}
