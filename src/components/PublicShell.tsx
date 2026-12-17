import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import { getSettings, getSiteContent } from "@/lib/content";
import type { SiteSettings } from "@/lib/types";
import type { SiteContent } from "@/lib/site-content";

export default async function PublicShell({
  children,
  settings,
  content,
}: {
  children: React.ReactNode;
  settings?: SiteSettings;
  content?: SiteContent;
}) {
  const s = settings ?? (await getSettings());
  const c = content ?? (await getSiteContent());
  return (
    <>
      <Navbar settings={s} content={c} />
      <main className="flex-1">{children}</main>
      <Footer settings={s} content={c} />
      <WhatsAppFloat settings={s} content={c} />
    </>
  );
}
