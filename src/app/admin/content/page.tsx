"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Save, RotateCcw, RefreshCw, Info, CheckCircle2, AlertCircle } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { createClient, hasSupabase } from "@/lib/supabase/client";
import {
  contentGroups,
  mergeContent,
  siteContentDefaults,
  SITE_CONTENT_ID,
  type ContentGroup,
  type SiteContent,
} from "@/lib/site-content";

const DRAFT_KEY = "acuk_site_content";

function groupDefaults(group: ContentGroup): Partial<SiteContent> {
  const out: Record<string, string> = {};
  for (const f of group.fields) out[f.key] = siteContentDefaults[f.key];
  return out as Partial<SiteContent>;
}

export default function AdminContent() {
  const connected = hasSupabase();
  const [content, setContent] = useState<SiteContent>(() => ({ ...siteContentDefaults }) as SiteContent);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [active, setActive] = useState(contentGroups[0].id);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [loadError, setLoadError] = useState("");

  const showToast = useCallback((type: "ok" | "err", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  }, []);

  const loadFromDb = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    if (!hasSupabase()) {
      try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (raw) setContent(mergeContent(JSON.parse(raw)));
        else setContent({ ...siteContentDefaults } as SiteContent);
      } catch {
        setContent({ ...siteContentDefaults } as SiteContent);
      }
      setDirty(false);
      setLoading(false);
      return;
    }
    try {
      const sb = createClient();
      const { data, error } = await sb
        .from("site_settings")
        .select("about_story")
        .eq("id", SITE_CONTENT_ID)
        .maybeSingle();
      if (error) throw error;
      const raw = data?.about_story ? String(data.about_story) : "";
      if (raw) {
        try {
          setContent(mergeContent(JSON.parse(raw)));
        } catch {
          setContent({ ...siteContentDefaults } as SiteContent);
        }
      } else {
        setContent({ ...siteContentDefaults } as SiteContent);
      }
    } catch (e) {
      console.error(e);
      setLoadError("Gagal memuat konten dari database. Menampilkan teks default.");
      setContent({ ...siteContentDefaults } as SiteContent);
    }
    setDirty(false);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadFromDb();
  }, [loadFromDb]);

  const activeGroup = useMemo(
    () => contentGroups.find((g) => g.id === active) || contentGroups[0],
    [active]
  );

  function updateField(key: keyof SiteContent, value: string) {
    setContent((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  }

  function resetGroup() {
    if (!confirm(`Kembalikan semua teks di bagian "${activeGroup.title}" ke default?`)) return;
    setContent((prev) => ({ ...prev, ...groupDefaults(activeGroup) }));
    setDirty(true);
  }

  async function save() {
    setSaving(true);
    try {
      // Hanya simpan key yang dikenal, selalu sebagai string.
      const payload = mergeContent(content);
      if (!hasSupabase()) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
        setDirty(false);
        showToast("ok", "Konten disimpan (mode demo lokal).");
        return;
      }
      const sb = createClient();
      const { error } = await sb.from("site_settings").upsert(
        {
          id: SITE_CONTENT_ID,
          brand: "SITE_CONTENT",
          about_story: JSON.stringify(payload),
        },
        { onConflict: "id" }
      );
      if (error) throw error;
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch { /* ignore */ }
      setDirty(false);
      showToast("ok", "Konten berhasil disimpan. Perubahan langsung tampil di website publik setelah halaman di-refresh.");
    } catch (e) {
      console.error(e);
      const msg = e && typeof e === "object" && "message" in e ? String((e as { message: unknown }).message) : "";
      showToast("err", `Gagal menyimpan konten${msg ? `: ${msg}` : "."} Pastikan kamu login sebagai admin.`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <AdminShell
      title="Konten Website"
      action={
        <div className="flex items-center gap-2">
          <button
            onClick={() => void loadFromDb()}
            disabled={loading || saving}
            title="Muat ulang dari database"
            aria-label="Muat ulang dari database"
            className="btn-outline !py-2.5 !px-3.5 sm:!px-4 text-xs disabled:opacity-60"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            <span className="hidden md:inline">Muat Ulang</span>
          </button>
          <button
            onClick={() => void save()}
            disabled={loading || saving}
            className="btn-primary !py-2.5 !px-3.5 sm:!px-4 text-xs disabled:opacity-60"
          >
            <Save size={14} /> {saving ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      }
    >
      {toast && (
        <div
          role="status"
          className={`mb-5 px-4 py-3 rounded-[22px] border text-sm flex items-start gap-2.5 ${
            toast.type === "ok"
              ? "bg-[#edf7f1] border-[#d7eadf] text-[#3f7659]"
              : "bg-[#fbf1f4] border-[#ecd7df] text-[#9b5165]"
          }`}
        >
          {toast.type === "ok" ? <CheckCircle2 size={17} className="mt-0.5 shrink-0" /> : <AlertCircle size={17} className="mt-0.5 shrink-0" />}
          <span>{toast.text}</span>
        </div>
      )}
      {loadError && (
        <div className="mb-5 px-4 py-3 rounded-[22px] bg-[#fdf6ec] border border-[#f3e2c6] text-sm text-[#8a6a2f]">{loadError}</div>
      )}

      <div className="card p-5 sm:p-6 mb-5 sm:mb-6">
        <div className="flex items-start gap-3">
          <span className="w-9 h-9 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center shrink-0">
            <Info size={17} />
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-[#29272c] text-sm sm:text-base">Ubah semua teks website dari sini</p>
            <p className="text-xs sm:text-sm text-[#6a6368] leading-6 sm:leading-7 mt-1">
              Semua teks di website publik (Home, About, Portfolio, Gallery, Fashion Show, Services, Contact,
              Lacak Pesanan, menu, dan footer) bisa diubah di sini. Setelah klik <b>Simpan</b>, perubahan
              <b> langsung tampil</b> di website publik saat halaman di-refresh — tanpa perlu deploy ulang.
            </p>
            <p className="text-xs text-[#8b8288] leading-6 mt-1.5">
              Gunakan <code className="bg-[#f8ecf1] px-1.5 py-0.5 rounded-full text-[#862543]">{"{brand}"}</code> untuk
              nama brand, <code className="bg-[#f8ecf1] px-1.5 py-0.5 rounded-full text-[#862543]">{"{year}"}</code> untuk
              tahun berjalan. Nama brand, tagline, deskripsi singkat, dan cerita brand diatur di menu
              <b> Pengaturan</b>.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-5 sm:mb-6">
        {contentGroups.map((g) => {
          const isActive = g.id === active;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActive(g.id)}
              className={`px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-medium tracking-[0.02em] border transition-all ${
                isActive
                  ? "bg-[#862543] text-white border-[#862543] shadow-[0_10px_22px_-14px_rgba(134,37,67,0.7)]"
                  : "bg-white text-[#575257] border-[#f1e4e9] hover:border-[#e3cbd4] hover:text-[#862543]"
              }`}
            >
              {g.title}
            </button>
          );
        })}
      </div>

      <div className="card p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5 sm:mb-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-[#29272c]">{activeGroup.title}</h2>
            {activeGroup.description && (
              <p className="text-sm text-[#8b8288] mt-1 leading-6">{activeGroup.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={resetGroup}
            disabled={loading}
            className="btn-outline !py-2 !px-3.5 text-[11px] sm:text-xs w-fit shrink-0 disabled:opacity-60"
          >
            <RotateCcw size={13} /> Reset bagian ini
          </button>
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse">
            {[0, 1, 2, 3].map((i) => (
              <div key={i}>
                <div className="h-3.5 w-32 bg-[#f3e8ec] rounded-full mb-2" />
                <div className="h-11 w-full bg-[#faf3f6] rounded-[18px]" />
              </div>
            ))}
            <p className="text-sm text-[#8b8288] pt-2">Memuat konten...</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {activeGroup.fields.map((f) => {
              const isArea = f.type === "textarea";
              return (
                <div key={f.key} className={isArea ? "sm:col-span-2" : "sm:col-span-1"}>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label className="label !mb-0" htmlFor={`field-${f.key}`}>{f.label}</label>
                    {content[f.key] !== siteContentDefaults[f.key] && (
                      <button
                        type="button"
                        title="Kembalikan ke teks default"
                        onClick={() => updateField(f.key, siteContentDefaults[f.key])}
                        className="text-[10px] text-[#b07a8c] hover:text-[#862543] inline-flex items-center gap-1 shrink-0"
                      >
                        <RotateCcw size={11} /> default
                      </button>
                    )}
                  </div>
                  {isArea ? (
                    <textarea
                      id={`field-${f.key}`}
                      className="input min-h-[84px] leading-7"
                      value={content[f.key]}
                      onChange={(e) => updateField(f.key, e.target.value)}
                    />
                  ) : (
                    <input
                      id={`field-${f.key}`}
                      className="input"
                      value={content[f.key]}
                      onChange={(e) => updateField(f.key, e.target.value)}
                    />
                  )}
                  {f.hint && <p className="text-[11px] text-[#9a9298] mt-1.5">{f.hint}</p>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-xs text-[#8b8288]">
          {dirty ? "Ada perubahan yang belum disimpan." : connected ? "Konten tersinkron dengan database." : "Mode demo lokal."}
        </p>
        <button
          type="button"
          onClick={() => void save()}
          disabled={loading || saving}
          className="btn-primary justify-center disabled:opacity-60"
        >
          <Save size={15} /> {saving ? "Menyimpan..." : "Simpan Konten"}
        </button>
      </div>
    </AdminShell>
  );
}
