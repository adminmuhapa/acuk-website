import type { Metadata } from "next";
import { getSettings, supabaseConfigured } from "@/lib/content";
import LoginClient from "./LoginClient";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const settings = await getSettings();
  const supabaseMode = supabaseConfigured();
  const demoMode = !supabaseMode && process.env.NODE_ENV !== "production";
  return <LoginClient brand={settings.brand} supabaseMode={supabaseMode} demoMode={demoMode} />;
}
