"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, X, Phone, Mail } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, uid } from "@/lib/admin-store";
import { formatDateShort } from "@/lib/data";
import type { Customer } from "@/lib/types";

const empty: Customer = { id: "", name: "", phone: "", email: "", address: "", notes: "", created_at: "" };

export default function AdminCustomers() {
  const items = useStore((s) => s.customers);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Customer>(empty);
  const [editing, setEditing] = useState<string | null>(null);

  function startAdd() { setForm({ ...empty, id: uid("c"), created_at: new Date().toISOString().slice(0, 10) }); setEditing(null); setOpen(true); }
  function startEdit(item: Customer) { setForm({ ...item }); setEditing(item.id); setOpen(true); }
  function save() {
    if (!form.name.trim()) return;
    if (editing) setStore({ customers: items.map((i) => (i.id === editing ? form : i)) });
    else setStore({ customers: [form, ...items] });
    setOpen(false);
  }
  function remove(id: string) { if (confirm("Hapus customer ini?")) setStore({ customers: items.filter((i) => i.id !== id) }); }

  return (
    <AdminShell title="Customers" action={<button onClick={startAdd} className="btn-primary !py-2.5 !px-4 text-xs"><Plus size={15} /> Tambah</button>}>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Nama</th><th>Kontak</th><th>Alamat</th><th>Catatan</th><th>Terdaftar</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td className="font-medium text-[#2b2433]">{c.name}</td>
                  <td>
                    <div className="text-sm">{c.phone}</div>
                    {c.email && <div className="text-xs text-[#8a8291]">{c.email}</div>}
                  </td>
                  <td className="text-[#6e6475]">{c.address || "-"}</td>
                  <td className="text-[#6e6475] max-w-[220px]"><span className="line-clamp-2">{c.notes || "-"}</span></td>
                  <td className="text-[#6e6475]">{formatDateShort(c.created_at)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(c)} className="p-2 rounded hover:bg-[#f3eef7] text-[#6e6475] hover:text-[#6d4f82]"><Pencil size={16} /></button>
                      <button onClick={() => remove(c.id)} className="p-2 rounded hover:bg-[#f8f4fa] text-[#6e6475] hover:text-[#9a5c7a]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={6} className="text-center py-10 text-[#8a8291]">Belum ada customer.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/25 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-[6px] border border-[#e7e1ec] w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-5 border-b border-[#ece7f0] flex items-center justify-between">
              <h3 className="font-display text-2xl text-[#2b2433]">{editing ? "Edit Customer" : "Tambah Customer"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6e6475]"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div><label className="label">Nama</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">No. HP / WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              <div><label className="label">Email</label><input className="input" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">Alamat</label><input className="input" value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
              <div><label className="label">Catatan</label><textarea className="input min-h-[90px]" value={form.notes || ""} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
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

