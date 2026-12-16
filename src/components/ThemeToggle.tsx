"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "default" | "full";

export const THEME_STORAGE_KEY = "acuk_theme";
const THEME_EVENT = "acuk-theme-change";

function readTheme(): Theme {
  if (typeof document === "undefined") return "default";
  return document.documentElement.getAttribute("data-theme") === "full" ? "full" : "default";
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("default");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTheme(readTheme());
    const sync = () => setTheme(readTheme());
    window.addEventListener(THEME_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(THEME_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle() {
    const next: Theme = readTheme() === "full" ? "default" : "full";
    const root = document.documentElement;
    if (next === "full") root.setAttribute("data-theme", "full");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* ignore storage errors */
    }
    setTheme(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  const isFull = theme === "full";
  const label = !mounted ? "Tema" : isFull ? "Full" : "Default";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isFull ? "Ganti ke tema Default (terang)" : "Ganti ke tema Full (gelap)"}
      aria-pressed={isFull}
      title={isFull ? "Tema Full aktif — klik untuk tema Default" : "Ganti ke tema Full"}
      className={`theme-toggle ${isFull ? "is-full" : ""} ${className}`.trim()}
    >
      {isFull ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
      <span className="theme-toggle-label">{label}</span>
    </button>
  );
}
