import PublicShell from "@/components/PublicShell";
import { getSettings } from "@/lib/content";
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
  const settings = await getSettings();
  return (
    <PublicShell settings={settings}>
      <TrackClient brand={settings.brand} />
    </PublicShell>
  );
}
