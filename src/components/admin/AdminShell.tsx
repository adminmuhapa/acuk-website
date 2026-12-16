"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Images, FolderHeart, Sparkles, Scissors, Users, ShoppingBag,
  FileText, ReceiptText, BarChart3, Settings, LogOut, Menu, X, Shirt, Eye
} from "lucide-react";
import { hasSupabase, createClient } from "@/lib/supabase/client";
import { hydrateFromSupabase } from "@/lib/admin-store";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/portfolio", label: "Portfolio", icon: FolderHeart },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/fashion-show", label: "Fashion Show", icon: Sparkles },
  { href: "/admin/services", label: "Services", icon: Scissors },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/invoices", label: "Invoices", icon: FileText },
  { href: "/admin/receipts", label: "Kwitansi", icon: ReceiptText },
  { href: "/admin/reports", label: "Laporan", icon: BarChart3 },
  { href: "/admin/settings", label: "Pengaturan", icon: Settings },
];

export default function AdminShell({ children, title, action }: { children: React.ReactNode; title: string; action?: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    async function check() {
      if (hasSupabase()) {
        try {
          const sb = createClient();
          const { data } = await sb.auth.getSession();
          if (!data.session) {
            if (active) router.replace("/admin/login");
            return;
          }
          await hydrateFromSupabase();
          if (active) setReady(true);
          const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
            if (!session) router.replace("/admin/login");
          });
          unsubscribe = () => sub.subscription.unsubscribe();
        } catch {
          if (active) router.replace("/admin/login");
        }
      } else {
        const ok = typeof window !== "undefined" && localStorage.getItem("acuk_admin_auth") === "1";
        if (!ok) router.replace("/admin/login");
        else setReady(true);
      }
    }

    void check();
    return () => {
      active = false;
      if (unsubscribe) unsubscribe();
    };
  }, [router]);

  async function logout() {
    localStorage.removeItem("acuk_admin_auth");
    if (hasSupabase()) {
      try {
        const sb = createClient();
        await sb.auth.signOut();
      } catch { /* ignore */ }
    }
    router.push("/admin/login");
    router.refresh();
  }

  if (!ready) {
    return <div className="min-h-screen bg-[#fbf7f9] flex items-center justify-center text-[#6a6368]">Memuat...</div>;
  }

  const Sidebar = (
    <div className="flex flex-col h-full">
      <div className="h-[72px] px-6 flex items-center border-b border-[#e7dce1]">
        <Link href="/" className="font-display text-2xl tracking-[0.16em] text-[#29272c] font-semibold">
          ACUK<span className="text-[#a77bce]">.</span>
        </Link>
        <span className="ml-2 text-[10px] tracking-[0.16em] uppercase text-[#a6959f] mt-1">Admin</span>
      </div>
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-sm transition-colors ${
                active ? "bg-[#f8ecf1] text-[#862543] font-semibold" : "text-[#6a6368] hover:bg-[#fbf7f9] hover:text-[#29272c]"
              }`}
            >
              <Icon size={17} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-[#e7dce1] space-y-1">
        <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-sm text-[#6a6368] hover:bg-[#fbf7f9]">
          <Eye size={17} /> Lihat Website
        </Link>
        <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[6px] text-sm text-[#6a6368] hover:bg-[#fbf7f9]">
          <LogOut size={17} /> Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">{Sidebar}</aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/20" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-[280px] bg-white border-r border-[#e7dce1] shadow-xl">
            <button onClick={() => setOpen(false)} className="absolute top-5 right-4 p-1 text-[#6a6368]"><X size={20} /></button>
            {Sidebar}
          </aside>
        </div>
      )}

      <div className="admin-main">
        <div className="admin-topbar">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 -ml-2 text-[#6a6368]" onClick={() => setOpen(true)} aria-label="Menu">
              <Menu size={22} />
            </button>
            <div>
              <h1 className="font-display text-2xl text-[#29272c] leading-none">{title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">{action}</div>
        </div>
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}

