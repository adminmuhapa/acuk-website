"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, ChevronDown, ChevronUp } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import { formatRupiah, formatDateShort } from "@/lib/data";
import { ORDER_STATUSES, type Order, type OrderStatus } from "@/lib/types";

const empty: Order = {
  id: "", order_code: "", customer_name: "", customer_phone: "", service: "",
  description: "", status: "Pesanan diterima", progress: 0, total: 0, paid: 0,
  estimated_done: "", created_at: "",
};

function statusProgress(status: OrderStatus) {
  const idx = ORDER_STATUSES.indexOf(status);
  if (idx < 0) return 0;
  return Math.round((idx / (ORDER_STATUSES.length - 1)) * 100);
}

export default function AdminOrders() {
  const items = useStore((s) => s.orders);
  const progress = useStore((s) => s.orderProgress);
  const customers = useStore((s) => s.customers);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Order>(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [note, setNote] = useState("");

  function startAdd() {
    const n = items.length + 4;
    setForm({ ...empty, id: uid("o"), order_code: `ACK-2026-${String(n).padStart(3, "0")}`, created_at: new Date().toISOString().slice(0, 10) });
    setEditing(null); setOpen(true);
  }
  function startEdit(item: Order) { setForm({ ...item }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.order_code.trim() || !form.customer_name.trim()) return;
    const normalized = { ...form, progress: statusProgress(form.status) };
    if (editing) {
      setStore({ orders: items.map((i) => (i.id === editing ? normalized : i)) });
    } else {
      setStore({
        orders: [normalized, ...items],
        orderProgress: [
          { id: uid("op"), order_code: normalized.order_code, status: normalized.status, note: "Pesanan dibuat.", created_at: new Date().toISOString() },
          ...progress,
        ],
      });
    }
    setOpen(false);
  }
  function remove(id: string) {
    const o = items.find((x) => x.id === id);
    if (!confirm("Hapus pesanan ini?")) return;
    setStore({
      orders: items.filter((i) => i.id !== id),
      orderProgress: progress.filter((p) => p.order_code !== o?.order_code),
    });
  }
  function updateStatus(order: Order, status: OrderStatus) {
    const prog = statusProgress(status);
    setStore({
      orders: items.map((i) => (i.id === order.id ? { ...i, status, progress: prog } : i)),
      orderProgress: [
        { id: uid("op"), order_code: order.order_code, status, note: note || `Status diperbarui ke: ${status}`, created_at: new Date().toISOString() },
        ...progress,
      ],
    });
    setNote("");
  }

  return (
    <AdminShell title="Orders" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Tambah</button>}>
      <div className="space-y-4">
        {items.map((o) => {
          const timeline = progress.filter((p) => p.order_code === o.order_code).sort((a,b)=>+new Date(b.created_at)-+new Date(a.created_at));
          const isOpen = expanded === o.id;
          return (
            <div key={o.id} className="card overflow-hidden">
              <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-semibold text-[#29272c]">{o.order_code}</p>
                    <span className={`badge ${o.progress >= 100 ? "badge-green" : o.progress >= 50 ? "badge-gold" : "badge-pink"}`}>{o.status}</span>
                  </div>
                  <p className="text-sm text-[#6a6368] mt-1">{o.customer_name} · {o.service}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 bg-[#f1e0e5] rounded-full overflow-hidden flex-1 max-w-[260px]">
                      <div className="h-full bg-[#862543] rounded-full" style={{ width: `${o.progress}%` }} />
                    </div>
                    <span className="text-xs text-[#6a6368] font-medium">{o.progress}%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 text-sm">
                  <div className="sm:text-right">
                    <p className="font-medium text-[#29272c]">{formatRupiah(o.total)}</p>
                    <p className="text-xs text-[#8b8288]">Sisa {formatRupiah(Math.max(0, o.total - o.paid))}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => setExpanded(isOpen ? null : o.id)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368]">{isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
                    <button onClick={() => startEdit(o)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368] hover:text-[#862543]"><Pencil size={16} /></button>
                    <button onClick={() => remove(o.id)} className="p-2 rounded-2xl hover:bg-[#fbf1f4] text-[#6a6368] hover:text-[#9b5165]"><Trash2 size={16} /></button>
                  </div>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-[#eadfe4] p-4 sm:p-5 bg-[#fefbfc] grid lg:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <p className="text-sm font-semibold text-[#29272c] mb-3">Update Progres</p>
                    <div className="space-y-3">
                      <div>
                        <label className="label">Status</label>
                        <select className="input" defaultValue={o.status} id={`status-${o.id}`}>
                          {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="label">Catatan update</label>
                        <input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Catatan untuk timeline..." />
                      </div>
                      <button
                        onClick={() => {
                          const el = document.getElementById(`status-${o.id}`) as HTMLSelectElement | null;
                          if (el) updateStatus(o, el.value as OrderStatus);
                        }}
                        className="btn-primary !py-2.5 !px-4 text-xs"
                      >
                        Simpan Progres
                      </button>
                    </div>
                    <div className="mt-5 text-sm text-[#6a6368] space-y-1">
                      <p><span className="text-[#8b8288]">Deskripsi:</span> {o.description}</p>
                      <p><span className="text-[#8b8288]">Estimasi selesai:</span> {o.estimated_done ? formatDateShort(o.estimated_done) : "-"}</p>
                      <p><span className="text-[#8b8288]">Dibuat:</span> {formatDateShort(o.created_at)}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#29272c] mb-3">Timeline</p>
                    <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                      {timeline.map((t) => (
                        <div key={t.id} className="flex gap-3">
                          <div className="w-2 h-2 rounded-full bg-[#a77bce] mt-2 shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-[#29272c]">{t.status}</p>
                            <p className="text-xs text-[#6a6368]">{t.note}</p>
                            <p className="text-[11px] text-[#9a9298] mt-0.5">{formatDateShort(t.created_at)}</p>
                          </div>
                        </div>
                      ))}
                      {timeline.length === 0 && <p className="text-sm text-[#9a9298]">Belum ada timeline.</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {items.length === 0 && <div className="card p-10 text-center text-[#8b8288]">Belum ada pesanan.</div>}
      </div>

      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-2xl max-h-[92dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit Pesanan" : "Tambah Pesanan"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div><label className="label">Kode Order</label><input className="input" value={form.order_code} onChange={(e) => setForm({ ...form, order_code: e.target.value })} /></div>
              <div><label className="label">Tanggal</label><input type="date" className="input" value={form.created_at?.slice(0,10) || ""} onChange={(e) => setForm({ ...form, created_at: e.target.value })} /></div>
              <div>
                <label className="label">Customer</label>
                <input className="input" list="customer-list" value={form.customer_name} onChange={(e) => {
                  const name = e.target.value;
                  const c = customers.find((x) => x.name.toLowerCase() === name.toLowerCase());
                  setForm({ ...form, customer_name: name, customer_phone: c?.phone || form.customer_phone });
                }} placeholder="Nama customer" />
                <datalist id="customer-list">{customers.map((c) => <option key={c.id} value={c.name} />)}</datalist>
              </div>
              <div><label className="label">No. HP</label><input className="input" value={form.customer_phone} onChange={(e) => setForm({ ...form, customer_phone: e.target.value })} /></div>
              <div><label className="label">Layanan</label><input className="input" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} placeholder="Custom Design / Jahit / dll" /></div>
              <div>
                <label className="label">Status</label>
                <select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as OrderStatus })}>
                  {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div><label className="label">Total (Rp)</label><input type="number" min={0} placeholder="0" className="input" value={form.total || ""} onChange={(e) => setForm({ ...form, total: Number(e.target.value) })} /></div>
              <div><label className="label">Sudah Dibayar (Rp)</label><input type="number" min={0} placeholder="0" className="input" value={form.paid || ""} onChange={(e) => setForm({ ...form, paid: Number(e.target.value) })} /></div>
              <div><label className="label">Estimasi Selesai</label><input type="date" className="input" value={form.estimated_done || ""} onChange={(e) => setForm({ ...form, estimated_done: e.target.value })} /></div>
              <div className="sm:col-span-2"><label className="label">Deskripsi Pesanan</label><textarea className="input min-h-[100px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            </div>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-t border-[#eadfe4] flex justify-end gap-2 sm:gap-3">
              <button onClick={() => setOpen(false)} className="btn-outline !py-2.5 !px-5">Batal</button>
              <button onClick={save} className="btn-primary !py-2.5 !px-5">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
