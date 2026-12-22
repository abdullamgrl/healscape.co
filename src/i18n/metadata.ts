import type { Metadata } from "next";
import { isPublic, localePath, locales } from "./config";
import { getI18n } from "./server";
import { localeInfo, type Locale } from "./config";
import { site } from "@/content/site";
import type { Messages } from "./messages";

/** What WhatsApp, Facebook and others show when a page is shared. Each language has its picture. */
export function shareMetadata(
  m: Messages,
  locale: Locale,
  path: string,
  title: string = m.meta.ogTitle,
  description: string = m.meta.ogDescription,
): Metadata["openGraph"] {
  return {
    type: "website",
    siteName: site.name,
    title,
    description,
    url: localePath(locale, path),
    locale: localeInfo[locale].ogLocale,
    images: [{ url: `/images/share-${locale}-2.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: m.meta.ogImageAlt }],
  };
}

/**
 * Title, description and addresses for a page: its canonical address in this language and,
 * once Arabic is public, links to the other language versions (hreflang).
 * Languages that aren't public yet are marked noindex.
 */
export async function pageMetadata(path: string, title: string | undefined, description: string | undefined): Promise<Metadata> {
  const { m, locale } = await getI18n();
  const languages = locales.every(isPublic)
    ? { ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])), "x-default": path }
    : undefined;
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    openGraph: shareMetadata(m, locale, path, title, description),
    alternates: { canonical: localePath(locale, path), languages },
    ...(isPublic(locale) ? {} : { robots: { index: false, follow: false } }),
  };
}
