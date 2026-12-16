"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ImageUpload from "@/components/admin/ImageUpload";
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
          <table className="table-stack">
            <thead><tr><th>Foto</th><th>Nama</th><th>Kategori</th><th>Tahun</th><th>Featured</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td data-label="">
                    <div className="relative w-16 h-[72px] rounded-[18px] bg-[#f7eaef] overflow-hidden border border-[#e7dce1]">
                      {item.image_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.image_url} alt={item.name} className="absolute inset-0 w-full h-full object-cover" />
                      )}
                    </div>
                  </td>
                  <td data-label="Nama" className="font-medium text-[#29272c]">
                    <div className="min-w-0">
                      <div>{item.name}</div>
                      <div className="text-xs text-[#8b8288] mt-1 line-clamp-1 max-w-[260px]">{item.description}</div>
                    </div>
                  </td>
                  <td data-label="Kategori"><span className="badge badge-pink">{item.category || "-"}</span></td>
                  <td data-label="Tahun">{item.year || "-"}</td>
                  <td data-label="Featured">{item.featured ? <span className="badge badge-green">Ya</span> : <span className="text-[#b3adb1] text-xs">Tidak</span>}</td>
                  <td data-label="Aksi">
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(item)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368] hover:text-[#862543]"><Pencil size={16} /></button>
                      <button onClick={() => remove(item.id)} className="p-2 rounded-2xl hover:bg-[#fbf1f4] text-[#6a6368] hover:text-[#9b5165]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={6} className="text-center py-10 text-[#8b8288]">Belum ada karya.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-2xl max-h-[92dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit Karya" : "Tambah Karya"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368] hover:text-[#29272c]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="sm:col-span-2"><label className="label">Nama Karya</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Kategori</label><input className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Evening Wear / Bridal / Casual" /></div>
              <div><label className="label">Tahun</label><input className="input" value={form.year || ""} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="2026" /></div>
              <div className="sm:col-span-2"><ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} label="Foto Karya" /></div>
              <div className="sm:col-span-2"><label className="label">Deskripsi</label><textarea className="input min-h-[110px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
              <label className="sm:col-span-2 flex items-start gap-3 text-sm text-[#3f3b42] leading-6"><input type="checkbox" className="mt-1 w-4 h-4 accent-[#862543] shrink-0" checked={!!form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> <span>Tampilkan sebagai featured di homepage</span></label>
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

