"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Images, FolderHeart, Sparkles, Scissors, Users, ShoppingBag,
  FileText, ReceiptText, BarChart3, Settings, LogOut, Menu, X, Eye, Pencil, Wallet
} from "lucide-react";
import { hasSupabase, createClient } from "@/lib/supabase/client";
import DevzyWatermark from "@/components/DevzyWatermark";
import { hydrateFromSupabase, useStore } from "@/lib/admin-store";
import ThemeToggle from "@/components/ThemeToggle";

const nav = [
  { href: "/pepehcantik", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pepehcantik/portfolio", label: "Portfolio", icon: FolderHeart },
  { href: "/pepehcantik/gallery", label: "Gallery", icon: Images },
  { href: "/pepehcantik/fashion-show", label: "Fashion Show", icon: Sparkles },
  { href: "/pepehcantik/services", label: "Services", icon: Scissors },
  { href: "/pepehcantik/customers", label: "Customers", icon: Users },
  { href: "/pepehcantik/orders", label: "Orders", icon: ShoppingBag },
  { href: "/pepehcantik/invoices", label: "Invoices", icon: FileText },
  { href: "/pepehcantik/receipts", label: "Kwitansi", icon: ReceiptText },
  { href: "/pepehcantik/incomes", label: "Pemasukan", icon: Wallet },
  { href: "/pepehcantik/reports", label: "Laporan", icon: BarChart3 },
  { href: "/pepehcantik/content", label: "Konten Website", icon: Pencil },
  { href: "/pepehcantik/settings", label: "Pengaturan", icon: Settings },
];

export default function AdminShell({ children, title, action }: { children: React.ReactNode; title: string; action?: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const brand = useStore((s) => s.settings.brand) || "ACUK";

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    async function check() {
      if (hasSupabase()) {
        try {
          const sb = createClient();
          const { data } = await sb.auth.getSession();
          if (!data.session) {
            if (active) router.replace("/pepehcantik/login");
            return;
          }
          await hydrateFromSupabase();
          if (active) setReady(true);
          const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
            if (!session) router.replace("/pepehcantik/login");
          });
          unsubscribe = () => sub.subscription.unsubscribe();
        } catch {
          if (active) router.replace("/pepehcantik/login");
        }
      } else {
        const ok = typeof window !== "undefined" && localStorage.getItem("acuk_admin_auth") === "1";
        if (!ok) router.replace("/pepehcantik/login");
        else setReady(true);
      }
    }

    void check();
    return () => {
      active = false;
      if (unsubscribe) unsubscribe();
    };
  }, [router]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  async function logout() {
    localStorage.removeItem("acuk_admin_auth");
    if (hasSupabase()) {
      try {
        const sb = createClient();
        await sb.auth.signOut();
      } catch { /* ignore */ }
    }
    router.push("/pepehcantik/login");
    router.refresh();
  }

  if (!ready) {
    return (
      <div className="admin-loading min-h-screen bg-[#fbf7f9] flex flex-col items-center justify-center gap-3 text-[#6a6368]">
        <Image src="/logo.png" alt={brand} width={56} height={57} className="h-14 w-auto drop-shadow-[0_8px_16px_rgba(134,37,67,0.2)]" />
        <span className="text-sm">Memuat dashboard...</span>
      </div>
    );
  }

  function renderSidebar(drawer = false) {
    return (
      <div className="flex flex-col h-full">
        <div className={`${drawer ? "h-[76px]" : "h-[84px]"} px-5 flex items-center gap-2 border-b border-[#f3e8ed] shrink-0`}>
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 min-w-0">
            <Image src="/logo.png" alt={`Logo ${brand}`} width={36} height={37} className="h-9 w-auto shrink-0 drop-shadow-[0_4px_8px_rgba(134,37,67,0.16)]" />
            <span className="font-display text-[18px] sm:text-[20px] xl:text-[22px] tracking-[0.1em] xl:tracking-[0.14em] text-[#29272c] font-semibold leading-none whitespace-nowrap truncate max-w-[120px] sm:max-w-[150px] xl:max-w-[170px]">
              {brand}<span className="text-[#862543]">.</span>
            </span>
          </Link>
          {drawer ? (
            <button onClick={() => setOpen(false)} aria-label="Tutup menu" className="ml-auto w-10 h-10 rounded-full bg-[#fbf3f6] flex items-center justify-center text-[#6a6368] shrink-0 hover:bg-[#f8ecf1]">
              <X size={18} />
            </button>
          ) : (
            <span className="ml-auto text-[9px] tracking-[0.14em] uppercase text-[#862543] bg-[#f7e9ee] border border-[#f3dde5] px-2.5 py-1 rounded-full font-semibold">
              Admin
            </span>
          )}
        </div>
        <nav className="flex-1 py-5 px-3.5 space-y-1.5 overflow-y-auto overscroll-contain">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-full text-sm transition-all ${
                  active
                    ? "bg-[#f7e9ee] text-[#862543] font-semibold shadow-[inset_0_0_0_1px_#f3dde5]"
                    : "text-[#6a6368] hover:bg-[#fbf3f6] hover:text-[#29272c]"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3.5 border-t border-[#f3e8ed] space-y-1.5 shrink-0">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-full text-sm text-[#6a6368] hover:bg-[#fbf3f6] hover:text-[#29272c] transition-colors">
            <Eye size={17} /> Lihat Website
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-full text-sm text-[#6a6368] hover:bg-[#fbf1f4] hover:text-[#9b5165] transition-colors">
            <LogOut size={17} /> Keluar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">{renderSidebar()}</aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden h-[100dvh]">
          <div className="absolute inset-0 bg-[#29272c]/30 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="admin-drawer absolute left-3 top-3 bottom-3 w-[min(290px,calc(100vw-48px))] bg-white rounded-[32px] border border-[#f1e4e9] shadow-[0_30px_70px_rgba(41,39,44,0.25)] overflow-hidden">
            {renderSidebar(true)}
          </aside>
        </div>
      )}

      <div className="admin-main">
        <div className="admin-topbar">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <button className="lg:hidden w-10 h-10 rounded-full bg-[#fbf3f6] flex items-center justify-center text-[#6a6368] shrink-0" onClick={() => setOpen(true)} aria-label="Buka menu">
              <Menu size={20} />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-base sm:text-2xl text-[#29272c] leading-none truncate">{title}</h1>
            </div>
          </div>
          <div className="admin-topbar-actions flex items-center gap-2 shrink-0">
            <ThemeToggle className="theme-toggle-compact" />
            {action}
          </div>
        </div>
        <div className="admin-content">{children}</div>
        <div className="px-4 sm:px-6 lg:px-8 pb-5 pt-1">
          <div className="border-t border-[#eadfe4] pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8b8288]">
            <p>© {new Date().getFullYear()} {brand}. All rights reserved.</p>
            <DevzyWatermark className="text-[#8b8288]" />
          </div>
        </div>
      </div>
    </div>
  );
}
