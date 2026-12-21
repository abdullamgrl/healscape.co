import { site, socialLinks } from "@/content/site";
import type { Faq } from "@/content/faqs";
import type { Specialist } from "@/content/specialists";
import type { Locale } from "@/i18n/config";
import { localeInfo } from "@/i18n/config";

/*
 * Structured data (schema.org) that tells search engines what the business is. Describe only
 * what visitors can also read on the page. HealScape coordinates care and does not treat, so it
 * is an Organization here, not a hospital or clinic.
 */

const orgId = `${site.url}/#organization`;
const absolute = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

export function organizationData(locale: Locale, description: string) {
  const social = socialLinks().map((s) => s.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: site.url,
        slogan: site.tagline,
        description,
        logo: `${site.url}/images/icon-512.png`,
        email: site.email,
        telephone: site.phoneE164,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kochi",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        areaServed: [
          ...site.areaServed.map((code) => ({ "@type": "Country", name: code })),
          ...site.continentsServed.map((name) => ({ "@type": "Continent", name })),
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.email,
          telephone: site.phoneE164,
          availableLanguage: site.languages,
        },
        ...(social.length ? { sameAs: social } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: site.url,
        inLanguage: localeInfo[locale].htmlLang,
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** The last crumb is the page itself and has no address. */
export function breadcrumbData(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: absolute(item.href) } : {}),
    })),
  };
}

export function faqData(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function specialistsData(specialists: Specialist[]) {
  return {
    "@context": "https://schema.org",
    "@graph": specialists.map((s) => ({
      "@type": "Person",
      "@id": `${site.url}/specialists#${s.id}`,
      name: s.name,
      description: s.summary,
      image: absolute(s.photoSrc),
    })),
  };
}
