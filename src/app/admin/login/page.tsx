"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowRight, Mail } from "lucide-react";
import { hasSupabase, createClient } from "@/lib/supabase/client";
import { hydrateFromSupabase } from "@/lib/admin-store";

export default function AdminLoginPage() {
  const router = useRouter();
  const supabaseMode = hasSupabase();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (supabaseMode) {
        const sb = createClient();
        const { error: authError } = await sb.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) {
          setError("Email atau password salah. Coba lagi.");
          setLoading(false);
          return;
        }
        await hydrateFromSupabase(true);
        router.push("/admin");
        router.refresh();
      } else {
        // Demo auth: fallback saat Supabase belum dikonfigurasi.
        const expected = process.env.NEXT_PUBLIC_ADMIN_DEMO_PASSWORD || "acuk2026";
        await new Promise((r) => setTimeout(r, 300));
        if (password === expected) {
          localStorage.setItem("acuk_admin_auth", "1");
          router.push("/admin");
        } else {
          setError("Password salah. Coba lagi.");
        }
      }
    } catch {
      setError("Gagal masuk. Periksa koneksi lalu coba lagi.");
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#f8f6fa] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="font-display text-4xl tracking-[0.18em] text-[#2b2433] font-semibold inline-block">
            ACUK<span className="text-[#8e74a3]">.</span>
          </Link>
          <p className="mt-3 text-sm text-[#6e6475]">Masuk ke dashboard admin</p>
        </div>

        <div className="card p-8">
          <div className="w-12 h-12 rounded-full bg-[#f1ecf6] text-[#6d4f82] flex items-center justify-center mx-auto">
            <Lock size={20} />
          </div>
          <h1 className="font-display text-2xl text-[#2b2433] text-center mt-5">Admin Login</h1>
          <p className="text-sm text-[#6e6475] text-center mt-2 leading-6">
            {supabaseMode
              ? "Masuk menggunakan akun admin yang terdaftar di Supabase Auth."
              : "Gunakan password demo untuk preview. Nanti bisa dihubungkan ke Supabase Auth."}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {supabaseMode && (
              <div>
                <label className="label">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a93a0]" />
                  <input
                    type="email"
                    className="input !pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@acuk.id"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>
            )}
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                autoComplete="current-password"
                required
              />
            </div>
            {error && <p className="text-sm text-[#9a5c7a] bg-[#f8f4fa] border border-[#e6d9ee] px-3 py-2 rounded">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading ? "Memproses..." : "Masuk"} <ArrowRight size={16} />
            </button>
          </form>

          {!supabaseMode && (
            <p className="mt-6 text-xs text-[#9a93a0] text-center leading-6">
              Password demo default: <span className="font-mono text-[#6e6475]">acuk2026</span>
            </p>
          )}
        </div>

        <p className="text-center mt-6">
          <Link href="/" className="text-sm text-[#6e6475] hover:text-[#6d4f82]">← Kembali ke website</Link>
        </p>
      </div>
    </div>
  );
}
