"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, Printer, Download } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import { formatRupiah, formatDate } from "@/lib/data";
import type { Receipt } from "@/lib/types";

const empty: Receipt = {
  id: "", receipt_no: "", invoice_no: "", order_code: "", customer_name: "",
  amount: 0, method: "Transfer Bank", paid_at: "", notes: "",
};

export default function AdminReceipts() {
  const items = useStore((s) => s.receipts);
  const invoices = useStore((s) => s.invoices);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Receipt>(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [view, setView] = useState<Receipt | null>(null);

  function startAdd() {
    const n = items.length + 4;
    setForm({ ...empty, id: uid("r"), receipt_no: `KWT-2026-${String(n).padStart(3, "0")}`, paid_at: new Date().toISOString().slice(0, 10) });
    setEditing(null); setOpen(true);
  }
  function startEdit(item: Receipt) { setForm({ ...item }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.receipt_no.trim() || !form.customer_name.trim()) return;
    if (editing) setStore({ receipts: items.map((i) => (i.id === editing ? form : i)) });
    else setStore({ receipts: [form, ...items] });
    setOpen(false);
  }
  function remove(id: string) { if (confirm("Hapus kwitansi ini?")) setStore({ receipts: items.filter((i) => i.id !== id) }); }

  function downloadPdf(r: Receipt) {
    import("jspdf").then(({ jsPDF }) => {
      const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a5" });
      const w = doc.internal.pageSize.getWidth();
      const h = doc.internal.pageSize.getHeight();
      // border
      doc.setDrawColor(142, 116, 163); doc.setLineWidth(0.5); doc.rect(8, 8, w - 16, h - 16);
      doc.setDrawColor(231, 225, 236); doc.setLineWidth(0.2); doc.rect(10, 10, w - 20, h - 20);
      doc.setFont("helvetica", "bold"); doc.setFontSize(20); doc.setTextColor(109, 79, 130);
      doc.text("ACUK", 18, 24);
      doc.setFontSize(9); doc.setFont("helvetica", "normal"); doc.setTextColor(110, 100, 117);
      doc.text("Custom Fashion & Tailoring", 18, 30);
      doc.setFont("helvetica", "bold"); doc.setFontSize(18); doc.setTextColor(43, 36, 51);
      doc.text("KWITANSI", w - 18, 24, { align: "right" });
      doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(110, 100, 117);
      doc.text(r.receipt_no, w - 18, 30, { align: "right" });

      let y = 44;
      const labelX = 18; const valX = 62;
      const row = (label: string, value: string) => {
        doc.setFont("helvetica", "normal"); doc.setTextColor(110, 100, 117); doc.text(label, labelX, y);
        doc.setTextColor(43, 36, 51); doc.text(":", 56, y);
        doc.text(value, valX, y);
        y += 8;
      };
      row("Telah terima dari", r.customer_name);
      row("Jumlah", formatRupiah(r.amount));
      row("Untuk pembayaran", `Order ${r.order_code || "-"} / Invoice ${r.invoice_no || "-"}`);
      row("Metode", r.method);
      row("Tanggal", formatDate(r.paid_at));

      if (r.notes) { doc.setTextColor(110, 100, 117); doc.text(`Catatan: ${r.notes}`, 18, y); y += 6; }

      // amount box
      doc.setFillColor(248, 246, 250); doc.roundedRect(18, h - 38, 70, 14, 2, 2, "F");
      doc.setFont("helvetica", "bold"); doc.setTextColor(109, 79, 130); doc.setFontSize(12);
      doc.text(formatRupiah(r.amount), 22, h - 29);

      doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(110, 100, 117);
      doc.text("Penerima,", w - 55, h - 38);
      doc.line(w - 65, h - 18, w - 20, h - 18);
      doc.text("ACUK", w - 48, h - 13);

      doc.save(`${r.receipt_no}.pdf`);
    });
  }

  return (
    <AdminShell title="Kwitansi" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Buat Kwitansi</button>}>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>No. Kwitansi</th><th>Invoice</th><th>Order</th><th>Customer</th><th>Jumlah</th><th>Metode</th><th>Tanggal</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id}>
                  <td className="font-medium text-[#2b2433]">{r.receipt_no}</td>
                  <td className="text-[#6e6475]">{r.invoice_no || "-"}</td>
                  <td className="text-[#6e6475]">{r.order_code || "-"}</td>
                  <td>{r.customer_name}</td>
                  <td className="font-medium">{formatRupiah(r.amount)}</td>
                  <td><span className="badge badge-gray">{r.method}</span></td>
                  <td className="text-[#6e6475]">{formatDate(r.paid_at)}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setView(r)} className="p-2 rounded hover:bg-[#f3eef7] text-[#6e6475]"><Printer size={16} /></button>
                      <button onClick={() => downloadPdf(r)} className="p-2 rounded hover:bg-[#f3eef7] text-[#6e6475]"><Download size={16} /></button>
                      <button onClick={() => startEdit(r)} className="p-2 rounded hover:bg-[#f3eef7] text-[#6e6475]"><Pencil size={16} /></button>
                      <button onClick={() => remove(r.id)} className="p-2 rounded hover:bg-[#f8f4fa] text-[#6e6475] hover:text-[#9a5c7a]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={8} className="text-center py-10 text-[#8a8291]">Belum ada kwitansi.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/25 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-[6px] border border-[#e7e1ec] w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-5 border-b border-[#ece7f0] flex items-center justify-between">
              <h3 className="font-display text-2xl text-[#2b2433]">{editing ? "Edit Kwitansi" : "Buat Kwitansi"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6e6475]"><X size={18} /></button>
            </div>
            <div className="p-6 grid sm:grid-cols-2 gap-5">
              <div><label className="label">No. Kwitansi</label><input className="input" value={form.receipt_no} onChange={(e) => setForm({ ...form, receipt_no: e.target.value })} /></div>
              <div>
                <label className="label">No. Invoice</label>
                <input className="input" list="inv-list" value={form.invoice_no} onChange={(e) => {
                  const no = e.target.value;
                  const inv = invoices.find((x) => x.invoice_no === no);
                  setForm({ ...form, invoice_no: no, order_code: inv?.order_code || form.order_code, customer_name: inv?.customer_name || form.customer_name, amount: inv ? (inv.total - inv.paid > 0 ? inv.total - inv.paid : inv.paid) : form.amount });
                }} />
                <datalist id="inv-list">{invoices.map((i) => <option key={i.id} value={i.invoice_no} />)}</datalist>
              </div>
              <div><label className="label">Kode Order</label><input className="input" value={form.order_code} onChange={(e) => setForm({ ...form, order_code: e.target.value })} /></div>
              <div><label className="label">Nama Customer</label><input className="input" value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} /></div>
              <div><label className="label">Jumlah (Rp)</label><input type="number" className="input" value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} /></div>
              <div>
                <label className="label">Metode</label>
                <select className="input" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })}>
                  <option>Transfer Bank</option>
                  <option>Tunai</option>
                  <option>QRIS</option>
                  <option>E-Wallet</option>
                </select>
              </div>
              <div><label className="label">Tanggal Bayar</label><input type="date" className="input" value={form.paid_at} onChange={(e) => setForm({ ...form, paid_at: e.target.value })} /></div>
              <div className="sm:col-span-2"><label className="label">Catatan</label><textarea className="input min-h-[80px]" value={form.notes || ""} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
            </div>
            <div className="px-6 py-5 border-t border-[#ece7f0] flex justify-end gap-3">
              <button onClick={() => setOpen(false)} className="btn-outline !py-2.5 !px-5">Batal</button>
              <button onClick={save} className="btn-primary !py-2.5 !px-5">Simpan</button>
            </div>
          </div>
        </div>
      )}

      {view && (
        <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center p-4" onClick={() => setView(null)}>
          <div className="bg-white rounded-[6px] border border-[#e7e1ec] w-full max-w-3xl max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[#ece7f0] flex items-center justify-between no-print">
              <h3 className="font-semibold text-[#2b2433]">Preview Kwitansi</h3>
              <div className="flex items-center gap-2">
                <button onClick={() => downloadPdf(view)} className="btn-outline !py-2 !px-4 text-xs"><Download size={14} /> PDF</button>
                <button onClick={() => window.print()} className="btn-primary !py-2 !px-4 text-xs"><Printer size={14} /> Cetak</button>
                <button onClick={() => setView(null)} className="p-2 text-[#6e6475]"><X size={18} /></button>
              </div>
            </div>
            <div className="p-8 md:p-10 print-area">
              <div className="border border-[#d5ccdc] p-8 relative">
                <div className="absolute inset-2 border border-[#ece7f0] pointer-events-none" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-6 border-b border-[#e7e1ec] pb-6">
                    <div>
                      <p className="font-display text-4xl tracking-[0.14em] text-[#2b2433]">ACUK<span className="text-[#8e74a3]">.</span></p>
                      <p className="text-sm text-[#6e6475] mt-2">Custom Fashion & Tailoring</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-3xl text-[#2b2433]">KWITANSI</p>
                      <p className="text-sm text-[#6e6475] mt-1">{view.receipt_no}</p>
                    </div>
                  </div>
                  <div className="mt-8 space-y-4 text-sm">
                    {[
                      ["Telah terima dari", view.customer_name],
                      ["Jumlah", formatRupiah(view.amount)],
                      ["Untuk pembayaran", `Order ${view.order_code || "-"} / Invoice ${view.invoice_no || "-"}`],
                      ["Metode pembayaran", view.method],
                      ["Tanggal", formatDate(view.paid_at)],
                    ].map(([l, v]) => (
                      <div key={l} className="grid grid-cols-[180px_16px_1fr] gap-2 items-start">
                        <span className="text-[#6e6475]">{l}</span><span className="text-[#6e6475]">:</span><span className="text-[#2b2433] font-medium">{v}</span>
                      </div>
                    ))}
                  </div>
                  {view.notes && <p className="mt-6 text-sm text-[#6e6475]"><span className="font-medium text-[#2b2433]">Catatan:</span> {view.notes}</p>}
                  <div className="mt-10 flex items-end justify-between gap-6">
                    <div className="bg-[#f8f6fa] border border-[#e7e1ec] px-6 py-4 rounded">
                      <p className="text-xs uppercase tracking-[0.12em] text-[#8a8291]">Jumlah diterima</p>
                      <p className="font-display text-2xl text-[#6d4f82] mt-1">{formatRupiah(view.amount)}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-[#6e6475] mb-16">Penerima,</p>
                      <div className="border-t border-[#d5ccdc] pt-2 px-8 text-sm font-medium text-[#2b2433]">ACUK</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
