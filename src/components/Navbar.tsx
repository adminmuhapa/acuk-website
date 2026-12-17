"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import type { SiteSettings } from "@/lib/types";
import { fillTemplate, type SiteContent } from "@/lib/site-content";

export default function Navbar({ settings, content }: { settings: SiteSettings; content: SiteContent }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const brand = settings.brand || "ACUK";
  const wa = settings.whatsapp || process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984";
  const t = (key: keyof SiteContent) => fillTemplate(content[key], { brand });
  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/portfolio", label: t("nav.portfolio") },
    { href: "/gallery", label: t("nav.gallery") },
    { href: "/fashion-show", label: t("nav.fashionShow") },
    { href: "/services", label: t("nav.services") },
    { href: "/contact", label: t("nav.contact") },
  ];
  const waHref = `https://wa.me/${wa}?text=${encodeURIComponent(t("nav.waMessage"))}`;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  return (
    <header className="sticky top-0 z-40 pt-3 md:pt-4">
      <div className="container-shell">
        <div className="h-[64px] md:h-[72px] rounded-full bg-white/85 backdrop-blur-xl border border-[#f1e4e9] shadow-[0_16px_38px_-24px_rgba(134,37,67,0.4),0_2px_6px_rgba(41,39,44,0.03)] pl-4 pr-2.5 sm:pl-5 sm:pr-4 flex items-center justify-between gap-2 sm:gap-3 xl:gap-2">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 xl:gap-2 min-w-0" aria-label={`${brand} — Home`}>
            <Image
              src="/logo.png"
              alt={`Logo ${brand}`}
              width={40}
              height={41}
              priority
              className="h-8 sm:h-9 w-auto shrink-0 drop-shadow-[0_4px_8px_rgba(134,37,67,0.18)]"
            />
            <span className="font-display text-[14px] min-[380px]:text-[15px] sm:text-[20px] xl:text-[19px] tracking-[0.02em] sm:tracking-[0.14em] xl:tracking-[0.08em] text-[#29272c] font-semibold leading-none truncate max-w-[155px] sm:max-w-[260px] xl:max-w-[230px]">
              {brand}<span className="text-[#862543]">.</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-0.5">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3 xl:px-2 py-2 rounded-full text-[12px] xl:text-[11px] tracking-[0.06em] uppercase transition-all whitespace-nowrap ${
                    active
                      ? "bg-[#f7e9ee] text-[#862543] font-semibold shadow-[inset_0_0_0_1px_#f3dde5]"
                      : "text-[#3f3b42] hover:bg-[#fbf3f6] hover:text-[#862543]"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-1">
            <Link
              href="/track"
              className="px-3.5 xl:px-2.5 py-2.5 rounded-full text-[12px] xl:text-[11px] tracking-[0.06em] uppercase text-[#3f3b42] hover:bg-[#fbf3f6] hover:text-[#862543] transition-colors whitespace-nowrap"
            >
              {t("nav.track")}
            </Link>
            <ThemeToggle />
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="btn-primary !py-3 !px-4 !text-[12px] !tracking-[0.06em] whitespace-nowrap"
            >
              {t("nav.orderWa")}
            </a>
          </div>

          <div className="xl:hidden flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle className="theme-toggle-compact" />
            <button
              className="w-11 h-11 rounded-full flex items-center justify-center text-[#29272c] bg-[#fbf3f6] hover:bg-[#f7e9ee] transition-colors"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="xl:hidden mt-2.5 rounded-[28px] sm:rounded-[32px] bg-white/95 backdrop-blur-xl border border-[#f1e4e9] shadow-[0_26px_55px_-26px_rgba(134,37,67,0.4)] p-4 sm:p-5 max-h-[calc(100dvh-110px)] overflow-y-auto">
            <nav className="flex flex-col gap-1.5">
              {links.map((l) => {
                const active = pathname === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`px-4 py-3 rounded-full text-[13px] tracking-[0.08em] uppercase transition-colors ${
                      active ? "bg-[#f7e9ee] text-[#862543] font-semibold" : "text-[#3f3b42] hover:bg-[#fbf3f6]"
                    }`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <Link
                href="/track"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-full text-[13px] tracking-[0.08em] uppercase text-[#3f3b42] hover:bg-[#fbf3f6]"
              >
                {t("nav.track")}
              </Link>
              <div className="mt-2 pt-3 border-t border-[#f1e4e9] flex items-center justify-between gap-3 px-4 py-2">
                <span className="text-[11px] tracking-[0.12em] uppercase text-[#8b8288]">{t("nav.themeLabel")}</span>
                <ThemeToggle />
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary w-full mt-2"
              >
                {t("nav.orderWa")}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
