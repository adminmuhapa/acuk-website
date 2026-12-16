import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import { getSettings } from "@/lib/content";
import type { SiteSettings } from "@/lib/types";

export default async function PublicShell({
  children,
  settings,
}: {
  children: React.ReactNode;
  settings?: SiteSettings;
}) {
  const s = settings ?? (await getSettings());
  return (
    <>
      <Navbar settings={s} />
      <main className="flex-1">{children}</main>
      <Footer settings={s} />
      <WhatsAppFloat settings={s} />
    </>
  );
}
