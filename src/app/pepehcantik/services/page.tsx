"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import type { Service } from "@/lib/types";

const empty: Service = { id: "", name: "", description: "", price_note: "", icon: "sparkles" };

export default function AdminServices() {
  const items = useStore((s) => s.services);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Service>(empty);
  const [editing, setEditing] = useState<string | null>(null);

  function startAdd() { setForm({ ...empty, id: uid("s") }); setEditing(null); setOpen(true); }
  function startEdit(item: Service) { setForm({ ...item }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.name.trim()) return;
    if (editing) setStore({ services: items.map((i) => (i.id === editing ? form : i)) });
    else setStore({ services: [...items, form] });
    setOpen(false);
  }
  function remove(id: string) { if (confirm("Hapus layanan ini?")) setStore({ services: items.filter((i) => i.id !== id) }); }

  return (
    <AdminShell title="Services" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Tambah</button>}>
      <div className="card">
        <div className="table-wrap">
          <table className="table-stack">
            <thead><tr><th>Nama Layanan</th><th>Deskripsi</th><th>Harga / Catatan</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td data-label="Nama Layanan" className="font-medium text-[#29272c]">{item.name}</td>
                  <td data-label="Deskripsi" className="text-[#6a6368] max-w-[420px]"><span className="line-clamp-2">{item.description}</span></td>
                  <td data-label="Harga / Catatan"><span className="badge badge-gold">{item.price_note}</span></td>
                  <td data-label="Aksi">
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(item)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368] hover:text-[#862543]"><Pencil size={16} /></button>
                      <button onClick={() => remove(item.id)} className="p-2 rounded-2xl hover:bg-[#fbf1f4] text-[#6a6368] hover:text-[#9b5165]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={4} className="text-center py-10 text-[#8b8288]">Belum ada layanan.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-lg max-h-[92dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit Layanan" : "Tambah Layanan"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div><label className="label">Nama Layanan</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Deskripsi</label><textarea className="input min-h-[100px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <div><label className="label">Catatan Harga</label><input className="input" value={form.price_note} onChange={(e) => setForm({ ...form, price_note: e.target.value })} placeholder="Mulai dari..." /></div>
              <div>
                <label className="label">Icon</label>
                <select className="input" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
                  <option value="sparkles">sparkles</option>
                  <option value="scissors">scissors</option>
                  <option value="flower">flower</option>
                  <option value="heart">heart</option>
                  <option value="ruler">ruler</option>
                  <option value="message">message</option>
                </select>
              </div>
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

