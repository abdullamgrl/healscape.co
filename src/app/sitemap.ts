import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/patient-journey", priority: 0.9 },
  { path: "/specialities", priority: 0.9 },
  { path: "/specialists", priority: 0.8 },
  { path: "/why-kerala", priority: 0.8 },
  { path: "/fees", priority: 0.8 },
  { path: "/faq", priority: 0.7 },
  { path: "/enquiry", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
  { path: "/partners", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
