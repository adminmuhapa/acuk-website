"use client";

import { useEffect, useState } from "react";
import { X, Wallet } from "lucide-react";

export const INCOME_METHODS = ["Tunai", "Transfer Bank", "QRIS", "E-Wallet", "Lainnya"];

export type IncomeDraft = {
  notes: string;
  amount: number;
  method: string;
  paid_at: string;
  order_code: string;
};

export function emptyIncomeDraft(): IncomeDraft {
  return {
    notes: "",
    amount: 0,
    method: "Tunai",
    paid_at: new Date().toISOString().slice(0, 10),
    order_code: "",
  };
}

export function draftFromPayment(p: {
  notes?: string;
  amount: number;
  method?: string;
  paid_at?: string;
  order_code?: string;
}): IncomeDraft {
  return {
    notes: p.notes || "",
    amount: p.amount || 0,
    method: p.method || "Tunai",
    paid_at: p.paid_at || new Date().toISOString().slice(0, 10),
    order_code: p.order_code || "",
  };
}

export default function IncomeFormModal({
  open,
  editing,
  initial,
  onClose,
  onSave,
}: {
  open: boolean;
  editing: boolean;
  initial: IncomeDraft;
  onClose: () => void;
  onSave: (draft: IncomeDraft) => void;
}) {
  const [form, setForm] = useState<IncomeDraft>(initial);
  const [error, setError] = useState("");

  // Reset isi form setiap kali modal dibuka / berganti mode edit.
  useEffect(() => {
    if (open) {
      setForm(initial);
      setError("");
    }
  }, [open, editing, initial]);

  if (!open) return null;

  function submit() {
    if (!form.notes.trim()) {
      setError("Keterangan pemasukan wajib diisi.");
      return;
    }
    if (!(Number(form.amount) > 0)) {
      setError("Jumlah pemasukan harus lebih dari 0.");
      return;
    }
    if (!form.paid_at) {
      setError("Tanggal pemasukan wajib diisi.");
      return;
    }
    onSave({
      notes: form.notes.trim(),
      amount: Number(form.amount),
      method: form.method || "Tunai",
      paid_at: form.paid_at,
      order_code: form.order_code.trim(),
    });
  }

  return (
    <div
      className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-xl max-h-[94dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="w-10 h-10 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0">
              <Wallet size={18} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">
                {editing ? "Edit Pemasukan Manual" : "Tambah Pemasukan Manual"}
              </h3>
              <p className="text-xs sm:text-sm text-[#8b8288] mt-1 leading-5">
                Catat penjualan / pemasukan di luar order website (offline). Otomatis masuk ke total Pemasukan.
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-[#6a6368] shrink-0" aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4 sm:gap-5">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="income-notes">Keterangan / Sumber Pemasukan</label>
            <input
              id="income-notes"
              className="input"
              placeholder="Contoh: Penjualan tunai di toko, jasa permak, pesanan offline"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="income-amount">Jumlah (Rp)</label>
            <input
              id="income-amount"
              type="number"
              min={0}
              className="input"
              placeholder="0"
              value={form.amount || ""}
              onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
            />
          </div>
          <div>
            <label className="label" htmlFor="income-date">Tanggal</label>
            <input
              id="income-date"
              type="date"
              className="input"
              value={form.paid_at}
              onChange={(e) => setForm({ ...form, paid_at: e.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="income-method">Metode</label>
            <select
              id="income-method"
              className="input"
              value={form.method}
              onChange={(e) => setForm({ ...form, method: e.target.value })}
            >
              {INCOME_METHODS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="income-ref">Referensi (opsional)</label>
            <input
              id="income-ref"
              className="input"
              placeholder="No. order / nama customer"
              value={form.order_code}
              onChange={(e) => setForm({ ...form, order_code: e.target.value })}
            />
          </div>
          {error && (
            <p className="sm:col-span-2 text-sm text-[#9b5165] bg-[#fbf1f4] border border-[#ecd7df] rounded-[18px] px-4 py-2.5">
              {error}
            </p>
          )}
        </div>

        <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-[#eadfe4] flex justify-end gap-2 sm:gap-3">
          <button onClick={onClose} className="btn-outline !py-2.5 !px-5">Batal</button>
          <button onClick={submit} className="btn-primary !py-2.5 !px-5">
            {editing ? "Simpan Perubahan" : "Simpan Pemasukan"}
          </button>
        </div>
      </div>
    </div>
  );
}
