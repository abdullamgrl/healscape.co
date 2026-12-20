import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "HealScape — Medical Navigation & Coordination in Kerala, India",
    template: "%s — HealScape",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `HealScape — ${site.tagline}`,
    description:
      "Medical navigation and coordination for international patients in Kerala, India. Share your reports, review specialist options and get a preliminary cost estimate.",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Pre-launch: keep the site out of search results (draft legal pages, unconfirmed details).
  // At launch, set SITE_INDEXABLE=true in Vercel's environment variables and redeploy.
  robots: process.env.SITE_INDEXABLE === "true" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0d3b34",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col font-sans text-base">
        <SiteHeader />
        <main id="main" className="flex-1 pb-6 pt-8 md:pt-12">
          {children}
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
