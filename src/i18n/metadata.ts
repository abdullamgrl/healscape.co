import type { Metadata } from "next";
import { isPublic, localePath, locales } from "./config";
import { getLocale } from "./server";

/**
 * Title, description and addresses for a page: its canonical address in this language and,
 * once Arabic is public, links to the other language versions (hreflang).
 * Languages that aren't public yet are marked noindex.
 */
export async function pageMetadata(path: string, title: string | undefined, description: string | undefined): Promise<Metadata> {
  const locale = await getLocale();
  const languages = locales.every(isPublic)
    ? { ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])), "x-default": path }
    : undefined;
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: localePath(locale, path), languages },
    ...(isPublic(locale) ? {} : { robots: { index: false, follow: false } }),
  };
}
