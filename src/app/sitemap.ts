import type { MetadataRoute } from "next";
import { feesPageShown, site } from "@/content/site";
import { isPublic, localePath, locales } from "@/i18n/config";

const pages: { path: string; priority: number; englishOnly?: boolean }[] = [
  { path: "/", priority: 1 },
  { path: "/patient-journey", priority: 0.9 },
  { path: "/specialities", priority: 0.9 },
  { path: "/specialists", priority: 0.8 },
  { path: "/why-kerala", priority: 0.8 },
  ...(feesPageShown ? [{ path: "/fees", priority: 0.8 }] : []),
  { path: "/faq", priority: 0.7 },
  { path: "/enquiry", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
  { path: "/partners", priority: 0.5 },
  { path: "/privacy", priority: 0.3, englishOnly: true },
  { path: "/terms", priority: 0.3, englishOnly: true },
];

const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** English pages, plus the other languages once they are public (ARABIC_PUBLIC=true). */
export default function sitemap(): MetadataRoute.Sitemap {
  const live = locales.filter(isPublic);
  return pages.flatMap(({ path, priority, englishOnly }) => {
    const versions = englishOnly ? (["en"] as const) : live;
    const languages =
      versions.length > 1 ? Object.fromEntries(versions.map((l) => [l, url(localePath(l, path))])) : undefined;
    return versions.map((l) => ({
      url: url(localePath(l, path)),
      changeFrequency: "monthly" as const,
      priority,
      ...(languages ? { alternates: { languages } } : {}),
    }));
  });
}
