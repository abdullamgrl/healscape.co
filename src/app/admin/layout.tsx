import type { Metadata } from "next";

/* The admin section: no website header/footer, and never in search results. */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · HealScape Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-page text-ink">{children}</div>;
}
