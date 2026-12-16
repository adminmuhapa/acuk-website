"use client";

import { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, resetStore } from "@/lib/admin-store";
import { Save, RotateCcw } from "lucide-react";

export default function AdminSettings() {
  const settings = useStore((s) => s.settings);
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  // sync when store hydrates
  if (form.brand !== settings.brand && form.brand === "ACUK" && settings.brand !== "ACUK") {
    setForm(settings);
  }

  function save() {
    setStore({ settings: form });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleReset() {
    if (!confirm("Reset semua data demo ke awal? Perubahan lokal akan hilang.")) return;
    resetStore();
    window.location.reload();
  }

  return (
    <AdminShell title="Pengaturan Website" action={
      <div className="flex items-center gap-2">
        <button onClick={handleReset} className="btn-outline !py-2.5 !px-4 text-xs"><RotateCcw size={14} /> Reset Data Demo</button>
        <button onClick={save} className="btn-primary !py-2.5 !px-4 text-xs"><Save size={14} /> Simpan</button>
      </div>
    }>
      {saved && <div className="mb-5 px-4 py-3 rounded bg-[#edf7f1] border border-[#d7eadf] text-sm text-[#4f8a6a]">Pengaturan disimpan.</div>}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="font-display text-xl text-[#2b2433]">Profil Brand</h2>
          <p className="text-sm text-[#8a8291] mt-1 mb-6">Informasi utama yang tampil di website.</p>
          <div className="space-y-4">
            <div><label className="label">Nama Brand</label><input className="input" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} /></div>
            <div><label className="label">Tagline</label><input className="input" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} /></div>
            <div><label className="label">Deskripsi Singkat (About)</label><textarea className="input min-h-[100px]" value={form.about_short} onChange={(e) => setForm({ ...form, about_short: e.target.value })} /></div>
            <div><label className="label">Cerita Brand (About)</label><textarea className="input min-h-[180px]" value={form.about_story} onChange={(e) => setForm({ ...form, about_story: e.target.value })} /></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl text-[#2b2433]">Kontak</h2>
            <p className="text-sm text-[#8a8291] mt-1 mb-6">Informasi kontak & sosial media.</p>
            <div className="space-y-4">
              <div><label className="label">Nomor WhatsApp (format 628...)</label><input className="input" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} /></div>
              <div><label className="label">Email</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">Instagram</label><input className="input" value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} /></div>
              <div><label className="label">Alamat</label><input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-xl text-[#2b2433]">Koneksi Supabase</h2>
            <p className="text-sm text-[#8a8291] mt-2 leading-7">
              Website ini sudah disiapkan untuk Supabase. Untuk menghubungkan:
            </p>
            <ol className="mt-4 space-y-2 text-sm text-[#5c5463] list-decimal list-inside leading-7">
              <li>Buat project di Supabase</li>
              <li>Jalankan SQL dari file <code className="bg-[#f3eef7] px-1.5 py-0.5 rounded text-xs">supabase/schema.sql</code></li>
              <li>Copy <code className="bg-[#f3eef7] px-1.5 py-0.5 rounded text-xs">.env.example</code> menjadi <code className="bg-[#f3eef7] px-1.5 py-0.5 rounded text-xs">.env.local</code></li>
              <li>Isi <code className="bg-[#f3eef7] px-1.5 py-0.5 rounded text-xs">NEXT_PUBLIC_SUPABASE_URL</code> dan <code className="bg-[#f3eef7] px-1.5 py-0.5 rounded text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
              <li>Restart dev server / redeploy</li>
            </ol>
            <p className="mt-4 text-xs text-[#8a8291]">Saat ini admin memakai mode demo lokal (localStorage) agar bisa langsung dicoba.</p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
