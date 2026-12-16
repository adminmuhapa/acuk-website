"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/gallery", label: "Gallery" },
  { href: "/fashion-show", label: "Fashion Show" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#faf8fc]/92 backdrop-blur-md border-b border-[#e7e1ec]">
      <div className="container-shell h-[78px] flex items-center justify-between gap-6">
        <Link href="/" className="font-display text-[28px] tracking-[0.18em] text-[#2b2433] font-semibold">
          ACUK<span className="text-[#8e74a3]">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[13px] tracking-[0.08em] uppercase transition-colors ${
                  active ? "text-[#6d4f82]" : "text-[#4a4152] hover:text-[#6d4f82]"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/track" className="text-[13px] tracking-[0.08em] uppercase text-[#4a4152] hover:text-[#6d4f82] mr-2">
            Lacak Pesanan
          </Link>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984"}?text=${encodeURIComponent("Halo ACUK, saya ingin konsultasi pesanan.")}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary !py-3 !px-5"
          >
            Order via WA
          </a>
        </div>

        <button
          className="lg:hidden p-2 text-[#2b2433]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#e7e1ec] bg-[#faf8fc]">
          <nav className="container-shell py-5 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`text-[13px] tracking-[0.08em] uppercase ${
                  pathname === l.href ? "text-[#6d4f82]" : "text-[#4a4152]"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link href="/track" onClick={() => setOpen(false)} className="text-[13px] tracking-[0.08em] uppercase text-[#4a4152]">
              Lacak Pesanan
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER || "6289655375984"}?text=${encodeURIComponent("Halo ACUK, saya ingin konsultasi pesanan.")}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-fit mt-2"
            >
              Order via WA
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

