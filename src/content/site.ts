/**
 * Business details used across the site. Change contact details here only.
 */
export const site = {
  name: "HealScape",
  url: "https://healscape.co",
  tagline: "Right Care. Clear Plan. Before You Travel.",
  description:
    "HealScape helps international patients plan treatment and Ayurveda wellness in Kerala, India: specialist review, video consultation and one complete package covering hospital, medical visa, travel and accommodation.",
  email: "care@healscape.co",
  phoneDisplay: "+91 75919 55666",
  phoneE164: "+917591955666",
  whatsappNumber: "917591955666",
  base: "Kerala, India",
  /** Where HealScape is based (city). The full registered address is still to come. */
  location: "Kochi, Kerala, India",
  /** Initial review promise shown in the hero and journey. Confirm before launch. */
  reviewTime: "48–72 hours",
  /** ISO country codes of the main markets (Gulf states). */
  areaServed: ["AE", "SA", "OM", "QA", "KW", "BH"],
  languages: ["English", "Malayalam"],
  // TODO: add the registered company name and office address once confirmed.
} as const;

export const whatsappMessages = {
  general: "Hello HealScape, I'd like to enquire about treatment in Kerala.",
  consultation: "Hello HealScape, I'd like to request a video consultation in my language.",
  journey: "Hello HealScape, I'd like to start my patient journey.",
  specialist: "Hello HealScape, I'd like help finding the right specialist.",
  partner: "Hello HealScape, I'm contacting you about a hospital or specialist partnership.",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Patient Journey", href: "/patient-journey" },
  { label: "Specialists", href: "/specialists" },
  { label: "Why Kerala", href: "/why-kerala" },
  { label: "Fees", href: "/fees" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavItem[] = [
  { label: "Specialities", href: "/specialities" },
  { label: "Patient Journey", href: "/patient-journey" },
  { label: "Specialists", href: "/specialists" },
  { label: "Why Kerala", href: "/why-kerala" },
  { label: "Fees & Transparency", href: "/fees" },
  { label: "For Hospitals & Doctors", href: "/partners" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];
