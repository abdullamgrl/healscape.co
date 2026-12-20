/*
 * Languages of the public website. English lives at the usual addresses (/fees), Arabic under
 * /ar (/ar/fees); src/proxy.ts maps English addresses onto the [lang] folder behind the scenes.
 * Safe to import anywhere (no server-only code).
 */

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const localeInfo: Record<Locale, { name: string; dir: "ltr" | "rtl"; htmlLang: string; ogLocale: string }> = {
  en: { name: "English", dir: "ltr", htmlLang: "en", ogLocale: "en_GB" },
  ar: { name: "العربية", dir: "rtl", htmlLang: "ar", ogLocale: "ar_AR" },
};

/**
 * Arabic stays out of sight until a native speaker has reviewed it: not linked from the English
 * site, not in the sitemap and marked noindex. Set ARABIC_PUBLIC=true in Vercel and redeploy to
 * publish it (language switcher, sitemap, Google).
 */
export const isPublic = (locale: Locale) => locale === "en" || process.env.ARABIC_PUBLIC === "true";

/** "/fees" -> "/ar/fees" for Arabic. Leaves anchors ("#faq") and external links alone. */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale || !path.startsWith("/")) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/?") || path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** The same page in another language: "/ar/fees" -> "/fees", "/fees" -> "/ar/fees". */
export function switchLocalePath(pathname: string, to: Locale): string {
  const bare = pathname.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";
  return localePath(to, bare);
}
