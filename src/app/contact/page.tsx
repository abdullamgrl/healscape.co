import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { site, whatsappMessages } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { PageHero } from "@/components/ui/blocks";
import { WhatsAppIcon } from "@/components/ui/icons";
import { EnquirySection } from "@/components/enquiry/EnquirySection";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: `Contact HealScape by WhatsApp, phone or email (${site.email}). Patients and partners: send a written enquiry first, then we arrange a call once the case is clear.`,
};

const channels = [
  {
    label: "WhatsApp",
    value: site.phoneDisplay,
    href: whatsappLink(whatsappMessages.general),
    note: "Fastest for messages and sending reports",
    icon: <WhatsAppIcon size={20} />,
    external: true,
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "Best for detailed enquiries and attachments",
    icon: <Mail size={20} aria-hidden="true" />,
  },
  {
    label: "Phone",
    value: site.phoneDisplay,
    href: `tel:${site.phoneE164}`,
    note: "Once your case is clear, we arrange a call",
    icon: <Phone size={20} aria-hidden="true" />,
  },
];

export default function ContactPage() {
  return (
    <div className="wrap">
      <PageHero crumb="Contact" badge="Contact" title="Talk to a HealScape coordinator.">
        Patients and partners reach us the same way: a written enquiry first, then a call once the case is clear.
      </PageHero>

      <div className="mt-9 grid gap-4 md:grid-cols-3">
        {channels.map((c) => (
          <a
            key={c.label}
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="card flex items-start gap-3.5 p-5 text-inherit no-underline transition hover:-translate-y-0.5 hover:border-emerald"
          >
            <span className="icon-tile">{c.icon}</span>
            <span>
              <span className="eyebrow block">{c.label}</span>
              <strong className="block text-[16px] text-forest">{c.value}</strong>
              <small className="block text-[13.5px] text-ink-muted">{c.note}</small>
            </span>
          </a>
        ))}
      </div>

      <EnquirySection />
    </div>
  );
}
