"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-[100dvh] bg-[#f9f3f5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg text-center">
        <div className="card p-7 sm:p-10">
          <p className="font-display text-5xl sm:text-6xl text-[#862543] leading-none">Ups!</p>
          <h1 className="font-display text-2xl sm:text-3xl text-[#29272c] mt-4">Terjadi kesalahan</h1>
          <p className="mt-3 text-sm sm:text-base text-[#6a6368] leading-7">
            Maaf, halaman ini gagal dimuat. Silakan coba lagi atau kembali ke beranda.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <button onClick={() => reset()} className="btn-primary justify-center">
              <RotateCcw size={16} /> Coba Lagi
            </button>
            <Link href="/" className="btn-outline justify-center">
              <Home size={16} /> Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
