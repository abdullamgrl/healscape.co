import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

/* The admin section has its own root layout: no website header/footer, never in search results. */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · HealScape Admin" },
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = { themeColor: "#0d3b34" };

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-page font-sans text-base text-ink">{children}</body>
    </html>
  );
}
