"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, Printer, Download } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import { formatRupiah, formatDate, formatDateShort } from "@/lib/data";
import type { Invoice } from "@/lib/types";

const empty: Invoice = {
  id: "", invoice_no: "", order_code: "", customer_name: "", customer_phone: "",
  items: [{ name: "", qty: 1, price: 0 }], total: 0, paid: 0, status: "Belum Lunas",
  issued_at: "", due_at: "", notes: "",
};

function calcTotal(items: { name: string; qty: number; price: number }[]) {
  return items.reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.price) || 0), 0);
}

export default function AdminInvoices() {
  const items = useStore((s) => s.invoices);
  const orders = useStore((s) => s.orders);
  const settings = useStore((s) => s.settings);
  const brand = settings.brand || "ACUK";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Invoice>(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [view, setView] = useState<Invoice | null>(null);

  function startAdd() {
    const n = items.length + 4;
    setForm({ ...empty, id: uid("inv"), invoice_no: `INV-2026-${String(n).padStart(3, "0")}`, issued_at: new Date().toISOString().slice(0, 10) });
    setEditing(null); setOpen(true);
  }
  function startEdit(item: Invoice) { setForm({ ...JSON.parse(JSON.stringify(item)) }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.invoice_no.trim() || !form.customer_name.trim()) return;
    const total = calcTotal(form.items);
    const normalized = { ...form, total, status: form.paid >= total && total > 0 ? "Lunas" as const : "Belum Lunas" as const };
    if (editing) setStore({ invoices: items.map((i) => (i.id === editing ? normalized : i)) });
    else setStore({ invoices: [normalized, ...items] });
    setOpen(false);
  }
  function remove(id: string) { if (confirm("Hapus invoice ini?")) setStore({ invoices: items.filter((i) => i.id !== id) }); }
  function setItem(idx: number, key: "name" | "qty" | "price", value: string | number) {
    const next = [...form.items];
    next[idx] = { ...next[idx], [key]: value };
    setForm({ ...form, items: next, total: calcTotal(next) });
  }

  function downloadPdf(inv: Invoice) {
    import("jspdf").then(({ jsPDF }) => {
      const doc = new jsPDF();
      const pageW = doc.internal.pageSize.getWidth();
      let y = 20;
      doc.setFont("helvetica", "bold"); doc.setFontSize(22); doc.setTextColor(109, 79, 130);
      doc.text(brand, 20, y);
      doc.setFontSize(10); doc.setTextColor(110, 100, 117); doc.setFont("helvetica", "normal");
      doc.text("Custom Fashion & Tailoring", 20, y + 6);
      doc.setFont("helvetica", "bold"); doc.setFontSize(16); doc.setTextColor(43, 36, 51);
      doc.text("INVOICE", pageW - 20, y, { align: "right" });
      doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(110, 100, 117);
      doc.text(inv.invoice_no, pageW - 20, y + 7, { align: "right" });
      y += 22;
      doc.setDrawColor(231, 225, 236); doc.line(20, y, pageW - 20, y); y += 10;
      doc.setTextColor(43, 36, 51); doc.setFont("helvetica", "bold"); doc.text("Ditagihkan kepada:", 20, y);
      doc.setFont("helvetica", "normal"); doc.text(inv.customer_name, 20, y + 6);
      doc.text(inv.customer_phone || "-", 20, y + 12);
      doc.text(`Order: ${inv.order_code || "-"}`, 20, y + 18);
      doc.text(`Tanggal: ${formatDate(inv.issued_at)}`, pageW - 20, y, { align: "right" });
      doc.text(`Jatuh tempo: ${inv.due_at ? formatDate(inv.due_at) : "-"}`, pageW - 20, y + 6, { align: "right" });
      doc.text(`Status: ${inv.status}`, pageW - 20, y + 12, { align: "right" });
      y += 30;
      doc.setFillColor(248, 246, 250); doc.rect(20, y - 5, pageW - 40, 9, "F");
      doc.setFont("helvetica", "bold"); doc.text("Item", 22, y); doc.text("Qty", 120, y); doc.text("Harga", 140, y); doc.text("Jumlah", pageW - 22, y, { align: "right" });
      y += 8; doc.setFont("helvetica", "normal");
      inv.items.forEach((it) => {
        doc.text(it.name || "-", 22, y);
        doc.text(String(it.qty), 120, y);
        doc.text(formatRupiah(it.price), 140, y);
        doc.text(formatRupiah(it.qty * it.price), pageW - 22, y, { align: "right" });
        y += 8;
      });
      y += 4; doc.line(120, y, pageW - 20, y); y += 8;
      doc.text("Total", 140, y); doc.setFont("helvetica", "bold"); doc.text(formatRupiah(inv.total), pageW - 22, y, { align: "right" }); y += 7;
      doc.setFont("helvetica", "normal"); doc.text("Dibayar", 140, y); doc.text(formatRupiah(inv.paid), pageW - 22, y, { align: "right" }); y += 7;
      doc.setFont("helvetica", "bold"); doc.setTextColor(109, 79, 130);
      doc.text("Sisa", 140, y); doc.text(formatRupiah(Math.max(0, inv.total - inv.paid)), pageW - 22, y, { align: "right" });
      y += 14; doc.setTextColor(110, 100, 117); doc.setFont("helvetica", "normal"); doc.setFontSize(9);
      if (inv.notes) { doc.text(`Catatan: ${inv.notes}`, 20, y); y += 6; }
      doc.text(`Terima kasih telah mempercayakan busana Anda kepada ${brand}.`, 20, y + 10);
      doc.save(`${inv.invoice_no}.pdf`);
    });
  }

  return (
    <AdminShell title="Invoices" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Buat Invoice</button>}>
      <div className="card">
        <div className="table-wrap">
          <table className="table-stack">
            <thead><tr><th>No. Invoice</th><th>Order</th><th>Customer</th><th>Total</th><th>Dibayar</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((inv) => (
                <tr key={inv.id}>
                  <td data-label="No. Invoice" className="font-medium text-[#29272c]">{inv.invoice_no}</td>
                  <td data-label="Order" className="text-[#6a6368]">{inv.order_code}</td>
                  <td data-label="Customer">{inv.customer_name}</td>
                  <td data-label="Total">{formatRupiah(inv.total)}</td>
                  <td data-label="Dibayar">{formatRupiah(inv.paid)}</td>
                  <td data-label="Status"><span className={`badge ${inv.status === "Lunas" ? "badge-green" : "badge-gold"}`}>{inv.status}</span></td>
                  <td data-label="Aksi">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setView(inv)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368]" title="Lihat/Cetak"><Printer size={16} /></button>
                      <button onClick={() => downloadPdf(inv)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368]" title="Download PDF"><Download size={16} /></button>
                      <button onClick={() => startEdit(inv)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368]"><Pencil size={16} /></button>
                      <button onClick={() => remove(inv.id)} className="p-2 rounded-2xl hover:bg-[#fbf1f4] text-[#6a6368] hover:text-[#9b5165]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={7} className="text-center py-10 text-[#8b8288]">Belum ada invoice.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {/* FORM MODAL */}
      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-3xl max-h-[94dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit Invoice" : "Buat Invoice"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div><label className="label">No. Invoice</label><input className="input" value={form.invoice_no} onChange={(e) => setForm({ ...form, invoice_no: e.target.value })} /></div>
              <div>
                <label className="label">Kode Order</label>
                <input className="input" list="order-list" value={form.order_code} onChange={(e) => {
                  const code = e.target.value;
                  const o = orders.find((x) => x.order_code === code);
                  setForm({ ...form, order_code: code, customer_name: o?.customer_name || form.customer_name, customer_phone: o?.customer_phone || form.customer_phone });
                }} />
                <datalist id="order-list">{orders.map((o) => <option key={o.id} value={o.order_code} />)}</datalist>
              </div>
              <div><label className="label">Nama Customer</label><input className="input" value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} /></div>
              <div><label className="label">No. HP</label><input className="input" value={form.customer_phone} onChange={(e) => setForm({ ...form, customer_phone: e.target.value })} /></div>
              <div><label className="label">Tanggal Terbit</label><input type="date" className="input" value={form.issued_at} onChange={(e) => setForm({ ...form, issued_at: e.target.value })} /></div>
              <div><label className="label">Jatuh Tempo</label><input type="date" className="input" value={form.due_at || ""} onChange={(e) => setForm({ ...form, due_at: e.target.value })} /></div>

              <div className="sm:col-span-2">
                <label className="label">Item</label>
                <div className="space-y-3">
                  {form.items.map((it, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2">
                      <input className="input col-span-12 sm:col-span-6" placeholder="Nama item" value={it.name} onChange={(e) => setItem(idx, "name", e.target.value)} />
                      <input className="input col-span-4 sm:col-span-2" type="number" placeholder="Qty" value={it.qty} onChange={(e) => setItem(idx, "qty", Number(e.target.value))} />
                      <input className="input col-span-6 sm:col-span-3" type="number" min={0} placeholder="Harga" value={it.price || ""} onChange={(e) => setItem(idx, "price", Number(e.target.value))} />
                      <button className="col-span-2 sm:col-span-1 min-h-[48px] text-[#9b5165] hover:bg-[#fbf1f4] rounded-2xl" onClick={() => setForm({ ...form, items: form.items.filter((_, i) => i !== idx) })} disabled={form.items.length === 1}>×</button>
                    </div>
                  ))}
                </div>
                <button className="mt-3 text-sm text-[#862543] font-medium hover:underline" onClick={() => setForm({ ...form, items: [...form.items, { name: "", qty: 1, price: 0 }] })}>+ Tambah item</button>
              </div>

              <div><label className="label">Dibayar (Rp)</label><input type="number" min={0} placeholder="0" className="input" value={form.paid || ""} onChange={(e) => setForm({ ...form, paid: Number(e.target.value) })} /></div>
              <div><label className="label">Total (otomatis)</label><input className="input bg-[#fbf7f9]" value={calcTotal(form.items)} readOnly /></div>
              <div className="sm:col-span-2"><label className="label">Catatan</label><textarea className="input min-h-[80px]" value={form.notes || ""} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
            </div>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-[#eadfe4] flex justify-end gap-2 sm:gap-3">
              <button onClick={() => setOpen(false)} className="btn-outline !py-2.5 !px-5">Batal</button>
              <button onClick={save} className="btn-primary !py-2.5 !px-5">Simpan</button>
            </div>
          </div>
        </div>
      )}

      {/* PRINT/VIEW MODAL */}
      {view && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/35 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setView(null)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-3xl max-h-[94dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-3.5 sm:px-6 sm:py-4 border-b border-[#eadfe4] flex flex-wrap items-center justify-between gap-2 no-print">
              <h3 className="font-semibold text-[#29272c] whitespace-nowrap">Preview Invoice</h3>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button onClick={() => downloadPdf(view)} className="btn-outline !py-2 !px-3 sm:!px-4 text-xs"><Download size={14} /> PDF</button>
                <button onClick={() => window.print()} className="btn-primary !py-2 !px-3 sm:!px-4 text-xs"><Printer size={14} /> Cetak</button>
                <button onClick={() => setView(null)} className="p-2 text-[#6a6368]"><X size={18} /></button>
              </div>
            </div>
            <div className="p-5 sm:p-8 md:p-10 print-area" id="invoice-print">
              <div className="flex items-start justify-between gap-3 sm:gap-6 border-b border-[#e7dce1] pb-5 sm:pb-6">
                <div className="min-w-0">
                  <p className="font-display text-2xl sm:text-4xl tracking-[0.12em] sm:tracking-[0.14em] text-[#29272c] break-words">{brand}<span className="text-[#a77bce]">.</span></p>
                  <p className="text-xs sm:text-sm text-[#6a6368] mt-1.5 sm:mt-2">Custom Fashion & Tailoring</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-xl sm:text-3xl text-[#29272c]">INVOICE</p>
                  <p className="text-xs sm:text-sm text-[#6a6368] mt-1 break-all">{view.invoice_no}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 py-5 sm:py-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#8b8288] font-semibold">Ditagihkan kepada</p>
                  <p className="mt-2 font-semibold text-[#29272c]">{view.customer_name}</p>
                  <p className="text-sm text-[#6a6368]">{view.customer_phone}</p>
                  <p className="text-sm text-[#6a6368]">Order: {view.order_code}</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-sm text-[#6a6368]">Tanggal: <span className="text-[#29272c]">{formatDate(view.issued_at)}</span></p>
                  <p className="text-sm text-[#6a6368] mt-1">Jatuh tempo: <span className="text-[#29272c]">{view.due_at ? formatDate(view.due_at) : "-"}</span></p>
                  <p className="mt-2"><span className={`badge ${view.status === "Lunas" ? "badge-green" : "badge-gold"}`}>{view.status}</span></p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px]">
                  <thead><tr><th>Item</th><th>Qty</th><th>Harga</th><th className="text-right">Jumlah</th></tr></thead>
                  <tbody>
                    {view.items.map((it, i) => (
                      <tr key={i}>
                        <td>{it.name}</td>
                        <td>{it.qty}</td>
                        <td>{formatRupiah(it.price)}</td>
                        <td className="text-right">{formatRupiah(it.qty * it.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-5 sm:mt-6 flex justify-end">
                <div className="w-full max-w-xs space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-[#6a6368]">Total</span><span className="font-semibold text-[#29272c]">{formatRupiah(view.total)}</span></div>
                  <div className="flex justify-between"><span className="text-[#6a6368]">Dibayar</span><span>{formatRupiah(view.paid)}</span></div>
                  <div className="flex justify-between border-t border-[#e7dce1] pt-2 font-semibold text-[#862543]"><span>Sisa</span><span>{formatRupiah(Math.max(0, view.total - view.paid))}</span></div>
                </div>
              </div>
              {view.notes && <p className="mt-6 sm:mt-8 text-sm text-[#6a6368]"><span className="font-medium text-[#29272c]">Catatan:</span> {view.notes}</p>}
              <p className="mt-7 sm:mt-10 text-xs sm:text-sm text-[#8b8288] border-t border-[#eadfe4] pt-5">Terima kasih telah mempercayakan busana Anda kepada {brand}.</p>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
