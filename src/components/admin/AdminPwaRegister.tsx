"use client";

import { useEffect } from "react";

export default function AdminPwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost") return;
    navigator.serviceWorker.register("/pepehcantik-sw.js", { scope: "/pepehcantik" }).catch(() => {
      /* service worker tidak wajib untuk mengakses halaman admin */
    });
  }, []);
  return null;
}
