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
          <table>
            <thead><tr><th>Nama Layanan</th><th>Deskripsi</th><th>Harga / Catatan</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="font-medium text-[#2b2433]">{item.name}</td>
                  <td className="text-[#6e6475] max-w-[420px]"><span className="line-clamp-2">{item.description}</span></td>
                  <td><span className="badge badge-gold">{item.price_note}</span></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(item)} className="p-2 rounded hover:bg-[#f3eef7] text-[#6e6475] hover:text-[#6d4f82]"><Pencil size={16} /></button>
                      <button onClick={() => remove(item.id)} className="p-2 rounded hover:bg-[#f8f4fa] text-[#6e6475] hover:text-[#9a5c7a]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={4} className="text-center py-10 text-[#8a8291]">Belum ada layanan.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/25 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-[6px] border border-[#e7e1ec] w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-5 border-b border-[#ece7f0] flex items-center justify-between">
              <h3 className="font-display text-2xl text-[#2b2433]">{editing ? "Edit Layanan" : "Tambah Layanan"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6e6475]"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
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
            <div className="px-6 py-5 border-t border-[#ece7f0] flex justify-end gap-3">
              <button onClick={() => setOpen(false)} className="btn-outline !py-2.5 !px-5">Batal</button>
              <button onClick={save} className="btn-primary !py-2.5 !px-5">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

