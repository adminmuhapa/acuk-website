"use client";

import { useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useStore, setStore, resetStore } from "@/lib/admin-store";
import { Save, RotateCcw } from "lucide-react";
import { hasSupabase } from "@/lib/supabase/client";

export default function AdminSettings() {
  const connected = hasSupabase();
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
    if (!connected) {
      if (!confirm("Reset semua data demo ke awal? Perubahan lokal akan hilang.")) return;
      resetStore();
      window.location.reload();
      return;
    }
    if (!confirm("Muat ulang seluruh data dari Supabase?")) return;
    resetStore();
  }

  return (
    <AdminShell title="Pengaturan Website" action={
      <div className="flex items-center gap-2">
        <button onClick={handleReset} aria-label={connected ? "Muat Ulang Data" : "Reset Data Demo"} title={connected ? "Muat Ulang Data" : "Reset Data Demo"} className="btn-outline !py-2.5 !px-4 text-xs"><RotateCcw size={14} /> <span className="hidden md:inline">{connected ? "Muat Ulang Data" : "Reset Data Demo"}</span></button>
        <button onClick={save} className="btn-primary !py-2.5 !px-4 text-xs"><Save size={14} /> Simpan</button>
      </div>
    }>
      {saved && <div className="mb-5 px-4 py-3 rounded-[22px] bg-[#edf7f1] border border-[#d7eadf] text-sm text-[#4f8a6a]">Pengaturan disimpan.</div>}

      <div className="grid lg:grid-cols-2 gap-5 sm:gap-6">
        <div className="card p-5 sm:p-6">
          <h2 className="font-display text-xl text-[#29272c]">Profil Brand</h2>
          <p className="text-sm text-[#8b8288] mt-1 mb-5 sm:mb-6">Informasi utama yang tampil di website.</p>
          <div className="space-y-4">
            <div><label className="label">Nama Brand</label><input className="input" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} /></div>
            <div><label className="label">Tagline</label><input className="input" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} /></div>
            <div><label className="label">Deskripsi Singkat (About)</label><textarea className="input min-h-[100px]" value={form.about_short} onChange={(e) => setForm({ ...form, about_short: e.target.value })} /></div>
            <div><label className="label">Cerita Brand (About)</label><textarea className="input min-h-[180px]" value={form.about_story} onChange={(e) => setForm({ ...form, about_story: e.target.value })} /></div>
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-xl text-[#29272c]">Kontak</h2>
            <p className="text-sm text-[#8b8288] mt-1 mb-5 sm:mb-6">Informasi kontak & sosial media.</p>
            <div className="space-y-4">
              <div><label className="label">Nomor WhatsApp (format 628...)</label><input className="input" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} /></div>
              <div><label className="label">Email</label><input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">Instagram</label><input className="input" value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} /></div>
              <div><label className="label">Alamat</label><input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <h2 className="font-display text-xl text-[#29272c]">Koneksi Supabase</h2>
            {connected ? (
              <>
                <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#4f8a6a]">
                  <span className="w-2 h-2 rounded-full bg-[#4f8a6a]" /> Terhubung ke Supabase
                </p>
                <p className="text-sm text-[#8b8288] mt-2 leading-7">
                  Konten website dan data admin (portfolio, gallery, fashion show, layanan, customer, order, invoice, kwitansi) dibaca dan disimpan langsung ke database Supabase. Perubahan dari panel admin akan tampil di website publik setelah halaman dimuat ulang.
                </p>
              </>
            ) : (
              <>
                <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#9a7b3c]">
                  <span className="w-2 h-2 rounded-full bg-[#d6a84b]" /> Mode demo lokal (localStorage)
                </p>
                <p className="text-sm text-[#8b8288] mt-2 leading-7">
                  Website ini sudah disiapkan untuk Supabase. Untuk menghubungkan:
                </p>
                <ol className="mt-4 space-y-2 text-sm text-[#575257] list-decimal list-inside leading-7">
                  <li>Buat project di Supabase</li>
                  <li>Jalankan SQL dari file <code className="bg-[#f8ecf1] px-1.5 py-0.5 rounded-2xl text-xs">supabase/schema.sql</code></li>
                  <li>Copy <code className="bg-[#f8ecf1] px-1.5 py-0.5 rounded-2xl text-xs">.env.example</code> menjadi <code className="bg-[#f8ecf1] px-1.5 py-0.5 rounded-2xl text-xs">.env.local</code></li>
                  <li>Isi <code className="bg-[#f8ecf1] px-1.5 py-0.5 rounded-2xl text-xs">NEXT_PUBLIC_SUPABASE_URL</code> dan <code className="bg-[#f8ecf1] px-1.5 py-0.5 rounded-2xl text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
                  <li>Restart dev server / redeploy</li>
                </ol>
              </>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
