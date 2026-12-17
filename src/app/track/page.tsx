import PublicShell from "@/components/PublicShell";
import { getSettings, getSiteContent } from "@/lib/content";
import TrackClient from "./TrackClient";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: "Lacak Pesanan",
    description: `Lacak progres pesanan busana custom ${settings.brand}.`,
  };
}

export default async function TrackPage() {
  const [settings, content] = await Promise.all([getSettings(), getSiteContent()]);
  return (
    <PublicShell settings={settings} content={content}>
      <TrackClient brand={settings.brand} content={content} />
    </PublicShell>
  );
}
