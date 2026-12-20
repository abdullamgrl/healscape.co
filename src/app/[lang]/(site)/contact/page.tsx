import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { fmt } from "@/i18n/messages";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { whatsappLink } from "@/lib/links";
import { PageHero } from "@/components/ui/blocks";
import { WhatsAppIcon } from "@/components/ui/icons";
import { EnquirySection } from "@/components/enquiry/EnquirySection";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  const t = m.pages.contact;
  return pageMetadata("/contact", t.metaTitle, fmt(t.metaDescription, { email: site.email }));
}

export default async function ContactPage() {
  const { m } = await getI18n();
  const t = m.pages.contact;
  const channels = [
    {
      label: t.whatsApp,
      value: site.phoneDisplay,
      href: whatsappLink(m.whatsappMessages.general),
      note: t.whatsAppNote,
      icon: <WhatsAppIcon size={20} />,
      external: true,
    },
    {
      label: t.email,
      value: site.email,
      href: `mailto:${site.email}`,
      note: t.emailNote,
      icon: <Mail size={20} aria-hidden="true" />,
    },
    {
      label: t.phone,
      value: site.phoneDisplay,
      href: `tel:${site.phoneE164}`,
      note: t.phoneNote,
      icon: <Phone size={20} aria-hidden="true" />,
    },
  ];
  return (
    <div className="wrap">
      <PageHero crumb={t.crumb} badge={t.badge} title={t.title}>
        {t.intro}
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
              <strong className="block text-[16px] text-forest" dir="ltr">
                {c.value}
              </strong>
              <small className="block text-[13.5px] text-ink-muted">{c.note}</small>
            </span>
          </a>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-[15px] text-ink-2">
        <MapPin size={18} aria-hidden="true" className="shrink-0 text-emerald-text" />
        {t.basedIn} <strong className="font-semibold text-forest">{m.site.location}</strong>
      </p>

      <EnquirySection />
    </div>
  );
}
