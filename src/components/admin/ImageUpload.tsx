"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, UploadCloud } from "lucide-react";
import { hasSupabase, createClient } from "@/lib/supabase/client";

const BUCKET = "acuk-media";
const MAX_MB = 5;

export default function ImageUpload({
  value,
  onChange,
  label = "Foto",
  hint = "JPG, PNG, atau WEBP. Maksimal 5 MB.",
  aspect = "aspect-[4/5]",
}: {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  hint?: string;
  aspect?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  async function handleFile(file: File | null | undefined) {
    if (!file) return;
    setError("");

    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar (JPG, PNG, WEBP).");
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Ukuran foto maksimal ${MAX_MB} MB.`);
      return;
    }

    setUploading(true);
    try {
      if (hasSupabase()) {
        const sb = createClient();
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
        const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error: uploadError } = await sb.storage.from(BUCKET).upload(path, file, {
          cacheControl: "31536000",
          contentType: file.type,
          upsert: false,
        });
        if (uploadError) throw uploadError;
        const { data } = sb.storage.from(BUCKET).getPublicUrl(path);
        onChange(data.publicUrl);
      } else {
        // Mode demo lokal: simpan sebagai data URL.
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("Gagal membaca file."));
          reader.readAsDataURL(file);
        });
        onChange(dataUrl);
      }
    } catch {
      setError("Gagal mengunggah foto. Periksa koneksi lalu coba lagi.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <label className="label">{label}</label>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        className="hidden"
        onChange={(e) => void handleFile(e.target.files?.[0])}
      />

      {value ? (
        <div className="space-y-3">
          <div className={`relative w-full max-w-[240px] ${aspect} rounded-[32px] overflow-hidden border border-[#e7dce1] bg-[#f7eaef]`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
            {uploading && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white">
                <Loader2 size={22} className="animate-spin" />
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="text-xs px-4 py-2 rounded-full border border-[#e7dce1] text-[#6a6368] hover:border-[#c9829b] hover:text-[#862543] inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              {uploading ? <Loader2 size={13} className="animate-spin" /> : <UploadCloud size={13} />} Ganti Foto
            </button>
            <button
              type="button"
              disabled={uploading}
              onClick={() => onChange("")}
              className="text-xs px-4 py-2 rounded-full border border-[#e7dce1] text-[#9b5165] hover:border-[#c9829b] inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <Trash2 size={13} /> Hapus Foto
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            void handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`w-full min-h-[170px] rounded-[32px] border border-dashed flex flex-col items-center justify-center gap-2 px-6 py-8 text-center transition-colors ${
            dragging ? "border-[#862543] bg-[#f9edf2]" : "border-[#dcc9d0] bg-[#fdfafb] hover:border-[#c9829b] hover:bg-[#fbf1f4]"
          } disabled:opacity-60`}
        >
          {uploading ? (
            <>
              <Loader2 size={26} className="animate-spin text-[#862543]" />
              <span className="text-sm text-[#6a6368]">Mengunggah foto...</span>
            </>
          ) : (
            <>
              <ImagePlus size={26} className="text-[#a77bce]" />
              <span className="text-sm font-medium text-[#29272c]">Klik untuk pilih foto</span>
              <span className="text-xs text-[#8b8287]">atau seret & lepas foto ke sini</span>
              <span className="text-[11px] text-[#9a9297] mt-1">{hint}</span>
            </>
          )}
        </button>
      )}

      {error && <p className="mt-2 text-xs text-[#9b5165]">{error}</p>}
    </div>
  );
}
