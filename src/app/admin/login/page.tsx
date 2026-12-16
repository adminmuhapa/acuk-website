"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowRight, Mail } from "lucide-react";
import { hasSupabase, createClient } from "@/lib/supabase/client";
import { hydrateFromSupabase } from "@/lib/admin-store";
import ThemeToggle from "@/components/ThemeToggle";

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
    <div className="login-page min-h-screen relative overflow-hidden bg-[#fbf7f9] flex items-center justify-center px-4 sm:px-5 py-10 sm:py-16">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <ThemeToggle />
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 -right-24 w-[440px] h-[440px] rounded-full bg-[#f0e2e7]/70 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 w-[400px] h-[400px] rounded-full bg-[#f7e9ee]/80 blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-[240px] h-[240px] rounded-full bg-[#efe2f5]/50 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-6 sm:mb-7">
          <Link href="/" className="inline-flex flex-col items-center gap-2.5 sm:gap-3">
            <span className="login-logo w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white shadow-[0_22px_45px_-22px_rgba(134,37,67,0.45)] border border-[#f3e8ed] flex items-center justify-center">
              <Image src="/logo.png" alt="Logo ACUK" width={54} height={55} priority className="h-11 sm:h-14 w-auto" />
            </span>
            <span className="font-display text-3xl sm:text-4xl tracking-[0.18em] text-[#29272c] font-semibold">
              ACUK<span className="text-[#862543]">.</span>
            </span>
          </Link>
          <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm text-[#6a6368]">Masuk ke dashboard admin</p>
        </div>

        <div className="card !rounded-[32px] sm:!rounded-[40px] p-6 sm:p-8 md:p-9">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#f7e9ee] text-[#862543] flex items-center justify-center mx-auto shadow-[0_10px_20px_-12px_rgba(134,37,67,0.45)]">
            <Lock size={20} />
          </div>
          <h1 className="font-display text-xl sm:text-2xl text-[#29272c] text-center mt-4 sm:mt-5">Admin Login</h1>
          <p className="text-xs sm:text-sm text-[#6a6368] text-center mt-2 leading-6">
            {supabaseMode
              ? "Masuk menggunakan akun admin yang terdaftar di Supabase Auth."
              : "Gunakan password demo untuk preview. Nanti bisa dihubungkan ke Supabase Auth."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 sm:mt-7 space-y-4 sm:space-y-5">
            {supabaseMode && (
              <div>
                <label className="label">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b07a8c]" />
                  <input
                    type="email"
                    className="input !pl-11"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="acukcolection@gmail.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>
            )}
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b07a8c]" />
                <input
                  type="password"
                  className="input !pl-11"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>
            {error && <p className="text-sm text-[#9b5165] bg-[#fbf1f4] border border-[#ecd7df] px-4 py-2.5 rounded-full">{error}</p>}
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
              {loading ? "Memproses..." : "Masuk"} <ArrowRight size={16} />
            </button>
          </form>

          {!supabaseMode && (
            <p className="mt-6 text-xs text-[#9a9298] text-center leading-6">
              Password demo default: <span className="font-mono text-[#6a6368]">acuk2026</span>
            </p>
          )}
        </div>

        <p className="text-center mt-6">
          <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 border border-[#f1e4e9] text-sm text-[#6a6368] hover:text-[#862543] hover:border-[#e3cbd4] transition-colors shadow-[0_10px_24px_-18px_rgba(134,37,67,0.35)]">
            ← Kembali ke website
          </Link>
        </p>
      </div>
    </div>
  );
}
