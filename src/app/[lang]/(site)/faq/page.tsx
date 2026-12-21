import type { Metadata } from "next";
import { getFaqGroups } from "@/content/faqs";
import { site } from "@/content/site";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { ButtonLink } from "@/components/ui/buttons";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { CtaBand, PageHero } from "@/components/ui/blocks";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqData } from "@/lib/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return pageMetadata("/faq", m.pages.faq.metaTitle, m.pages.faq.metaDescription);
}

export default async function FaqPage() {
  const { m, l } = await getI18n();
  const t = m.pages.faq;
  const faqGroups = getFaqGroups(m, { phone: site.phoneDisplay, email: site.email });
  return (
    <div className="wrap">
      <JsonLd data={faqData(faqGroups.flatMap((g) => g.faqs))} />
      <PageHero crumb={t.crumb} badge={t.badge} title={t.title}>
        {t.intro}
      </PageHero>

      <nav aria-label={t.topics} className="mt-7 flex flex-wrap gap-2">
        {faqGroups.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-forest no-underline hover:border-emerald"
          >
            {g.title}
          </a>
        ))}
      </nav>

      <div className="mt-6 grid gap-6">
        {faqGroups.map((g) => (
          <section
            key={g.id}
            id={g.id}
            aria-labelledby={`${g.id}-h`}
            className="card px-[18px] py-[22px] md:px-[30px] md:py-7"
          >
            <h2 id={`${g.id}-h`} className="section-title mb-3.5 text-[21px]">
              {g.title}
            </h2>
            <FaqList faqs={g.faqs} />
          </section>
        ))}
      </div>

      <CtaBand
        title={t.ctaTitle}
        actions={
          <>
            <ButtonLink href={l("/enquiry")} variant="light" arrow>
              {m.common.startEnquiry}
            </ButtonLink>
            <WhatsAppCta message={m.whatsappMessages.general} />
          </>
        }
      >
        {t.ctaText}
      </CtaBand>
    </div>
  );
}
