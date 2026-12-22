import type { Messages } from "@/i18n/messages";

/**
 * Business details used across the site. Change contact details here only.
 * Text shown to visitors (in English and Arabic) lives in src/i18n/messages; the English
 * values below are for English-only places such as emails and the legal pages.
 */
export const site = {
  name: "HealScape",
  url: "https://healscape.co",
  tagline: "Your Healing Escape, Planned Before You Travel.",
  description:
    "HealScape is a medical tourism company helping international patients plan treatment, wellness and recovery in India. We arrange your whole trip in one package: medical visa, flights, accommodation and hospital appointments.",
  email: "care@healscape.co",
  phoneDisplay: "+91 75919 55666",
  phoneE164: "+917591955666",
  whatsappNumber: "917591955666",
  base: "Kerala, India",
  /** Where HealScape is based (city). The full registered address is still to come. */
  location: "Kochi, Kerala, India",
  /** Initial review promise shown in the hero and journey. Confirm before launch. */
  reviewTime: "48–72 hours",
  /** Main markets, for the structured data Google reads: ISO country codes (Gulf states and the US)… */
  areaServed: ["AE", "SA", "OM", "QA", "KW", "BH", "US"],
  /** …and whole continents. */
  continentsServed: ["Africa", "Europe"],
  languages: ["English", "Malayalam"],
  /**
   * Social media pages: paste the full address (https://…) between the quotes. Empty ones are
   * hidden; filled ones appear as icons in the footer and in the structured data for Google.
   */
  social: {
    instagram: "https://www.instagram.com/heal.scape.co",
    facebook: "https://www.facebook.com/healscape.kerala",
    linkedin: "https://www.linkedin.com/company/healscape/",
    youtube: "",
  },
  /**
   * Google Analytics Measurement ID ("G-…") and Meta Pixel / Dataset ID (digits). Not secret.
   * While both are empty there is no cookie banner and nothing is loaded.
   */
  tracking: {
    googleAnalytics: "G-7LK1HP7BHC",
    metaPixel: "1177936284644597",
  },
  // TODO: add the registered company name and office address once confirmed.
} as const;

/** True once Google Analytics or Meta is set up: turns on the cookie banner and its settings link. */
export const trackingOn = Object.values<string>(site.tracking).some(Boolean);

export type SocialId = keyof typeof site.social;

/** The social pages that have an address. */
export function socialLinks(): { id: SocialId; href: string }[] {
  return (Object.entries(site.social) as [SocialId, string][])
    .filter(([, href]) => href.startsWith("https://"))
    .map(([id, href]) => ({ id, href }));
}

/**
 * The Fees page is hidden until hospitals and doctors are onboarded. Set this to true to bring back
 * its links (menu and FAQ answers), its sitemap entry and its place in search engines.
 */
export const feesPageShown: boolean = false;

export type NavItem = { label: string; href: string };

export function mainNav(m: Messages): NavItem[] {
  return [
    { label: m.nav.patientJourney, href: "/patient-journey" },
    { label: m.nav.specialists, href: "/specialists" },
    { label: m.nav.whyKerala, href: "/why-kerala" },
    ...(feesPageShown ? [{ label: m.nav.fees, href: "/fees" }] : []),
    { label: m.nav.faq, href: "/faq" },
  ];
}

/** Footer links: FAQ and Contact, then the legal links. */
export function footerNav(m: Messages): NavItem[] {
  return [
    { label: m.nav.faq, href: "/faq" },
    { label: m.nav.contact, href: "/contact" },
  ];
}

/** Privacy and Terms are English-only for now (legal review), so these keep English addresses. */
export function legalNav(m: Messages): NavItem[] {
  return [
    { label: m.nav.privacy, href: "/privacy" },
    { label: m.nav.terms, href: "/terms" },
  ];
}
