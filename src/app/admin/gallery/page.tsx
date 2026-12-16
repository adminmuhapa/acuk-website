"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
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
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((item) => (
          <div key={item.id} className="card overflow-hidden group">
            <div className="relative aspect-[4/5] bg-[#f1ecf5]">
              {item.image_url && <Image src={item.image_url} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />}
            </div>
            <div className="p-4">
              <p className="text-[10px] tracking-[0.16em] uppercase text-[#6d4f82] font-semibold">{item.category}</p>
              <p className="font-medium text-[#2b2433] mt-1">{item.title}</p>
              <div className="flex gap-2 mt-4">
                <button onClick={() => startEdit(item)} className="text-xs px-3 py-1.5 rounded border border-[#e7e1ec] hover:border-[#cfc2da] text-[#6e6475] inline-flex items-center gap-1"><Pencil size={13} /> Edit</button>
                <button onClick={() => remove(item.id)} className="text-xs px-3 py-1.5 rounded border border-[#e7e1ec] hover:border-[#e0d4ea] text-[#7a6288] inline-flex items-center gap-1"><Trash2 size={13} /> Hapus</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <div className="card p-10 text-center text-[#8a8291]">Belum ada foto.</div>}

      {open && (
        <div className="fixed inset-0 z-50 bg-black/25 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-[6px] border border-[#e7e1ec] w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-5 border-b border-[#ece7f0] flex items-center justify-between">
              <h3 className="font-display text-2xl text-[#2b2433]">{editing ? "Edit Foto" : "Tambah Foto"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6e6475]"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="label">Judul</label><input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
              <div><label className="label">Kategori</label><input className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Behind the Scene / Collection / Detail" /></div>
              <div><label className="label">URL Gambar</label><input className="input" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." /></div>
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

