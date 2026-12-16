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
          <table className="table-stack">
            <thead><tr><th>Nama</th><th>Kontak</th><th>Alamat</th><th>Catatan</th><th>Terdaftar</th><th>Aksi</th></tr></thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td data-label="Nama" className="font-medium text-[#29272c]">{c.name}</td>
                  <td data-label="Kontak">
                    <div className="min-w-0">
                      <div className="text-sm">{c.phone}</div>
                      {c.email && <div className="text-xs text-[#8b8288] break-all">{c.email}</div>}
                    </div>
                  </td>
                  <td data-label="Alamat" className="text-[#6a6368]">{c.address || "-"}</td>
                  <td data-label="Catatan" className="text-[#6a6368] max-w-[220px]"><span className="line-clamp-2">{c.notes || "-"}</span></td>
                  <td data-label="Terdaftar" className="text-[#6a6368]">{formatDateShort(c.created_at)}</td>
                  <td data-label="Aksi">
                    <div className="flex items-center gap-2">
                      <button onClick={() => startEdit(c)} className="p-2 rounded-2xl hover:bg-[#f8ecf1] text-[#6a6368] hover:text-[#862543]"><Pencil size={16} /></button>
                      <button onClick={() => remove(c.id)} className="p-2 rounded-2xl hover:bg-[#fbf1f4] text-[#6a6368] hover:text-[#9b5165]"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan={6} className="text-center py-10 text-[#8b8288]">Belum ada customer.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="admin-modal fixed inset-0 z-50 bg-[#29272c]/30 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4" onClick={() => setOpen(false)}>
          <div className="admin-modal-panel bg-white rounded-[28px] sm:rounded-[32px] border border-[#f1e4e9] shadow-2xl shadow-[#862543]/10 w-full max-w-lg max-h-[92dvh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#eadfe4] flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl text-[#29272c]">{editing ? "Edit Customer" : "Tambah Customer"}</h3>
              <button onClick={() => setOpen(false)} className="p-2 text-[#6a6368]"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-6 space-y-4">
              <div><label className="label">Nama</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">No. HP / WhatsApp</label><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
              <div><label className="label">Email</label><input className="input" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">Alamat</label><input className="input" value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
              <div><label className="label">Catatan</label><textarea className="input min-h-[90px]" value={form.notes || ""} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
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

