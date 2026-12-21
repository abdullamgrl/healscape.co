import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Noto_Sans_Arabic } from "next/font/google";
import { site } from "@/content/site";
import { localeInfo, locales } from "@/i18n/config";
import { shareMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Headings (Latin only).
const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Arabic letters. Not preloaded: browsers only download it for pages that contain Arabic.
const arabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, m } = await getI18n();
  return {
    metadataBase: new URL(site.url),
    title: { default: m.meta.defaultTitle, template: m.meta.titleTemplate },
    description: m.meta.description,
    openGraph: shareMetadata(m, locale, "/"),
    twitter: { card: "summary_large_image" },
    // Set SITE_INDEXABLE=true in Vercel to allow search engines (pages that aren't public yet,
    // such as Arabic before review, override this with noindex in their own metadata).
    robots: process.env.SITE_INDEXABLE === "true" ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0d3b34",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale } = await getI18n();
  const { htmlLang, dir } = localeInfo[locale];
  return (
    <html lang={htmlLang} dir={dir} className={`${inter.variable} ${display.variable} ${arabic.variable}`} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col font-sans text-base">{children}</body>
    </html>
  );
}
