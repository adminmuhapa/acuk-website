"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import type { PortfolioItem } from "@/lib/types";

const empty: PortfolioItem = { id: "", name: "", category: "", description: "", image_url: "", year: "", featured: false };

export default function AdminPortfolio() {
  const items = useStore((s) => s.portfolio);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<PortfolioItem>(empty);
  const [editing, setEditing] = useState<string | null>(null);

  function startAdd() { setForm({ ...empty, id: uid("p") }); setEditing(null); setOpen(true); }
  function startEdit(item: PortfolioItem) { setForm({ ...item }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.name.trim()) return;
    if (editing) {
      setStore({ portfolio: items.map((i) => (i.id === editing ? form : i)) });
    } else {
      setStore({ portfolio: [form, ...items] });
    }
    setOpen(false);
  }
  function remove(id: string) {
    if (!confirm("Hapus karya ini?")) return;
    setStore({ portfolio: items.filter((i) => i.id !== id) });
  }

  return (
    <AdminShell title="Portfolio" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Tambah</button>}>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Foto</th><th>Nama</th><th>Kategori</th><th>Tahun</th><th>Featured</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="relative w-14 h-16 rounded bg-[#f1ecf5] overflow-hidden border border-[#e7e1ec]">
                      {item.image_url && <Image src={item.image_url} alt={item.name} fill className="object-cover" sizes="56px" />}
                    </div>
                  </td>
                  <td className="font-medium text-[#2b2433]">{item.name}<div className="text-xs text-[#8a8291] mt-1 line-clamp-1 max-w-[260px]">{item.description}</div></td>
                  <td><span className="badge badge-pink">{item.category || "-"}</span></td>
                  <td>{item.year || "-"}</td>
                  <td>{item.featured ? <span className="badge badge-green">Ya</span> : <span className="text-[#b5aebc] text-xs">Tidak</span>}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(item)} className="p-2 rounded hover:bg-[#f3eef7] text-[#6e6475] hover:text-[#6d4f82]"><Pencil size={16} /></button>
                      <button onClick={() => remove(item.id)} className="p-2 rounded hover:bg-[#f8f4fa] text-[#6e6475] hover:text-[#9a5c7a]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={6} className="text-center py-10 text-[#8a8291]">Belum ada karya.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/25 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-[6px] border border-[#e7e1ec] w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-5 border-b border-[#ece7f0] flex items-center justify-between">
              <h3 className="font-display text-2xl text-[#2b2433]">{editing ? "Edit Karya" : "Tambah Karya"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6e6475] hover:text-[#2b2433]"><X size={18} /></button>
            </div>
            <div className="p-6 grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2"><label className="label">Nama Karya</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Kategori</label><input className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Evening Wear / Bridal / Casual" /></div>
              <div><label className="label">Tahun</label><input className="input" value={form.year || ""} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="2026" /></div>
              <div className="sm:col-span-2"><label className="label">URL Gambar</label><input className="input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." /></div>
              <div className="sm:col-span-2"><label className="label">Deskripsi</label><textarea className="input min-h-[110px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <label className="flex items-center gap-3 text-sm text-[#4a4152]"><input type="checkbox" checked={!!form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Tampilkan sebagai featured di homepage</label>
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

