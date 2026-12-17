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
  const settings = useStore((s) => s.settings);
  const brand = settings.brand || "ACUK";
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
      doc.text(brand, 18, 24);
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
      doc.text(brand, w - 48, h - 13);

      doc.save(`${r.receipt_no}.pdf`);
    });
  }

  return (
    <AdminShell title="Kwitansi" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Buat Kwitansi</button>}>
      <div className="card">
        <div className="table-wrap">
          <table className="table-stack">
            <thead><tr><th>No. Kwitansi</th><th>Invoice</th><th>Order</th><th>Customer</th><th>Jumlah</th><th>Metode</th><th>Tanggal</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id}>
                  <td data-label="No. Kwitansi" className="font-medium text-[#29272c]">{r.receipt_no}</td>
                  <td data-label="Invoice" className="text-[#6a6368]">{r.invoice_no || "-"}</td>
                  <td data-label="Order" className="text-[#6a6368]">{r.order_code || "-"}</td>
                  <td data-label="Customer">{r.customer_name}</td>
                  <td data-label="Jumlah" className="font-medium">{formatRupiah(r.amount)}</td>
                  <td data-label="Metode"><span className="badge badge-gray">{r.method}</span></td>
                  <td data-label="Tanggal" className="text-[#6a6368]">{formatDate(r.paid_at)}</td>
                  <td data-label="Aksi">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setView(r)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368]"><Printer size={16} /></button>
                      <button onClick={() => downloadPdf(r)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368]"><Download size={16} /></button>
                      <button onClick={() => startEdit(r)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368]"><Pencil size={16} /></button>
                      <button onClick={() => remove(r.id)} className="p-2 rounded-2xl hover:bg-[#fbf1f4] text-[#6a6368] hover:text-[#9b5165]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={8} className="text-center py-10 text-[#8b8288]">Belum ada kwitansi.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-2xl max-h-[92dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit Kwitansi" : "Buat Kwitansi"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4 sm:gap-5">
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
              <div><label className="label">Jumlah (Rp)</label><input type="number" min={0} placeholder="0" className="input" value={form.amount || ""} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} /></div>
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
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-[#eadfe4] flex justify-end gap-2 sm:gap-3">
              <button onClick={() => setOpen(false)} className="btn-outline !py-2.5 !px-5">Batal</button>
              <button onClick={save} className="btn-primary !py-2.5 !px-5">Simpan</button>
            </div>
          </div>
        </div>
      )}

      {view && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/35 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setView(null)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-3xl max-h-[94dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-3.5 sm:px-6 sm:py-4 border-b border-[#eadfe4] flex flex-wrap items-center justify-between gap-2 no-print">
              <h3 className="font-semibold text-[#29272c] whitespace-nowrap">Preview Kwitansi</h3>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button onClick={() => downloadPdf(view)} className="btn-outline !py-2 !px-3 sm:!px-4 text-xs"><Download size={14} /> PDF</button>
                <button onClick={() => window.print()} className="btn-primary !py-2 !px-3 sm:!px-4 text-xs"><Printer size={14} /> Cetak</button>
                <button onClick={() => setView(null)} className="p-2 text-[#6a6368]"><X size={18} /></button>
              </div>
            </div>
            <div className="p-4 sm:p-8 md:p-10 print-area">
              <div className="border border-[#dbccd1] p-4 sm:p-8 relative">
                <div className="absolute inset-1.5 sm:inset-2 border border-[#eadfe4] pointer-events-none rounded-[16px] sm:rounded-[22px]" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-3 sm:gap-6 border-b border-[#e7dce1] pb-4 sm:pb-6">
                    <div className="min-w-0">
                      <p className="font-display text-2xl sm:text-4xl tracking-[0.12em] sm:tracking-[0.14em] text-[#29272c] break-words">{brand}<span className="text-[#a77bce]">.</span></p>
                      <p className="text-xs sm:text-sm text-[#6a6368] mt-1.5 sm:mt-2">Custom Fashion & Tailoring</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display text-lg sm:text-3xl text-[#29272c]">KWITANSI</p>
                      <p className="text-xs sm:text-sm text-[#6a6368] mt-1 break-all">{view.receipt_no}</p>
                    </div>
                  </div>
                  <div className="mt-5 sm:mt-8 space-y-3 sm:space-y-4 text-xs sm:text-sm">
                    {[
                      ["Telah terima dari", view.customer_name],
                      ["Jumlah", formatRupiah(view.amount)],
                      ["Untuk pembayaran", `Order ${view.order_code || "-"} / Invoice ${view.invoice_no || "-"}`],
                      ["Metode pembayaran", view.method],
                      ["Tanggal", formatDate(view.paid_at)],
                    ].map(([l, v]) => (
                      <div key={l} className="grid grid-cols-[108px_10px_1fr] sm:grid-cols-[180px_16px_1fr] gap-1.5 sm:gap-2 items-start">
                        <span className="text-[#6a6368]">{l}</span><span className="text-[#6a6368]">:</span><span className="text-[#29272c] font-medium break-words min-w-0">{v}</span>
                      </div>
                    ))}
                  </div>
                  {view.notes && <p className="mt-5 sm:mt-6 text-xs sm:text-sm text-[#6a6368]"><span className="font-medium text-[#29272c]">Catatan:</span> {view.notes}</p>}
                  <div className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="bg-[#fbf7f9] border border-[#e7dce1] px-4 py-3 sm:px-6 sm:py-4 rounded-[20px] sm:rounded-[24px] self-start">
                      <p className="text-[10px] sm:text-xs uppercase tracking-[0.12em] text-[#8b8288]">Jumlah diterima</p>
                      <p className="font-display text-xl sm:text-2xl text-[#862543] mt-1">{formatRupiah(view.amount)}</p>
                    </div>
                    <div className="text-center self-end">
                      <p className="text-xs sm:text-sm text-[#6a6368] mb-10 sm:mb-16">Penerima,</p>
                      <div className="border-t border-[#dbccd1] pt-2 px-6 sm:px-8 text-xs sm:text-sm font-medium text-[#29272c]">{brand}</div>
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
