"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ImageUpload from "@/components/admin/ImageUpload";
import { useStore, setStore, uid } from "@/lib/admin-store";
import { formatDate } from "@/lib/data";
import type { FashionShow } from "@/lib/types";

const empty: FashionShow = { id: "", title: "", event: "", location: "", date: "", description: "", image_url: "" };

export default function AdminFashionShow() {
  const items = useStore((s) => s.fashionShows);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FashionShow>(empty);
  const [editing, setEditing] = useState<string | null>(null);

  function startAdd() { setForm({ ...empty, id: uid("fs") }); setEditing(null); setOpen(true); }
  function startEdit(item: FashionShow) { setForm({ ...item }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.title.trim()) return;
    if (editing) setStore({ fashionShows: items.map((i) => (i.id === editing ? form : i)) });
    else setStore({ fashionShows: [form, ...items] });
    setOpen(false);
  }
  function remove(id: string) { if (confirm("Hapus data ini?")) setStore({ fashionShows: items.filter((i) => i.id !== id) }); }

  return (
    <AdminShell title="Fashion Show" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Tambah</button>}>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="card p-5 sm:p-6 flex flex-col md:flex-row md:items-start justify-between gap-4 sm:gap-5">
            <div className="min-w-0">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#862543] font-semibold">{item.event}</p>
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c] mt-1.5 sm:mt-2 break-words">{item.title}</h3>
              <p className="text-sm text-[#6a6368] mt-2 leading-7 max-w-2xl">{item.description}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-xs sm:text-sm text-[#766f74]">
                <span>{formatDate(item.date)}</span>
                <span>{item.location}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => startEdit(item)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368] hover:text-[#862543]"><Pencil size={16} /></button>
              <button onClick={() => remove(item.id)} className="p-2 rounded-2xl hover:bg-[#fbf1f4] text-[#6a6368] hover:text-[#9b5165]"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="card p-10 text-center text-[#8b8288]">Belum ada data.</div>}
      </div>

      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-2xl max-h-[92dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit" : "Tambah"} Fashion Show</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="sm:col-span-2"><label className="label">Judul</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><label className="label">Nama Event / Kompetisi</label><input className="input" value={form.event} onChange={(e) => setForm({ ...form, event: e.target.value })} /></div>
              <div><label className="label">Lokasi</label><input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
              <div><label className="label">Tanggal</label><input type="date" className="input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></div>
              <div className="sm:col-span-2"><ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} label="Foto Fashion Show" aspect="aspect-[5/4]" /></div>
              <div className="sm:col-span-2"><label className="label">Deskripsi</label><textarea className="input min-h-[110px]" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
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

