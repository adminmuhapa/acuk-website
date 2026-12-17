"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import ImageUpload from "@/components/admin/ImageUpload";
import { useStore, setStore, uid } from "@/lib/admin-store";
import type { GalleryItem } from "@/lib/types";

const empty: GalleryItem = { id: "", title: "", category: "", image_url: "" };

export default function AdminGallery() {
  const items = useStore((s) => s.gallery);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<GalleryItem>(empty);
  const [editing, setEditing] = useState<string | null>(null);

  function startAdd() { setForm({ ...empty, id: uid("g") }); setEditing(null); setOpen(true); }
  function startEdit(item: GalleryItem) { setForm({ ...item }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.title.trim()) return;
    if (editing) setStore({ gallery: items.map((i) => (i.id === editing ? form : i)) });
    else setStore({ gallery: [form, ...items] });
    setOpen(false);
  }
  function remove(id: string) { if (confirm("Hapus foto ini?")) setStore({ gallery: items.filter((i) => i.id !== id) }); }

  return (
    <AdminShell title="Gallery" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Tambah</button>}>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
        {items.map((item) => (
          <div key={item.id} className="card overflow-hidden group">
            <div className="relative aspect-[4/5] bg-[#f7eaef]">
              {item.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image_url} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
              )}
            </div>
            <div className="p-3 sm:p-4">
              <p className="text-[10px] tracking-[0.16em] uppercase text-[#862543] font-semibold truncate">{item.category}</p>
              <p className="font-medium text-[#29272c] mt-1 text-sm sm:text-base truncate">{item.title}</p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-3 sm:mt-4">
                <button onClick={() => startEdit(item)} className="text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 rounded-full border border-[#e7dce1] hover:border-[#d9bcc6] text-[#6a6368] inline-flex items-center gap-1"><Pencil size={13} /> Edit</button>
                <button onClick={() => remove(item.id)} className="text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 rounded-full border border-[#e7dce1] hover:border-[#ecd4dd] text-[#9b5165] inline-flex items-center gap-1"><Trash2 size={13} /> Hapus</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <div className="card p-10 text-center text-[#8b8288]">Belum ada foto.</div>}

      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-lg max-h-[92dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit Foto" : "Tambah Foto"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div><label className="label">Judul</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><label className="label">Kategori</label><input className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Behind the Scene / Collection / Detail" /></div>
              <ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} label="Foto Galeri" />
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

