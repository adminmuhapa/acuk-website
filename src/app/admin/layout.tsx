import type { Metadata } from "next";
import AdminPwaRegister from "@/components/admin/AdminPwaRegister";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
  manifest: "/admin/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "ACUK Collection Admin",
    statusBarStyle: "black-translucent",
  },
  icons: {
    apple: [{ url: "/admin-icon-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AdminPwaRegister />
      {children}
    </>
  );
}
