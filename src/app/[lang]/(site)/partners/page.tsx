import type { Metadata } from "next";
import { site } from "@/content/site";
import { fmt } from "@/i18n/messages";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { mailtoLink } from "@/lib/links";
import { ButtonLink } from "@/components/ui/buttons";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { CheckList, CtaBand, PageHero } from "@/components/ui/blocks";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return pageMetadata("/partners", m.pages.partners.metaTitle, m.pages.partners.metaDescription);
}

export default async function PartnersPage() {
  const { m } = await getI18n();
  const t = m.pages.partners;
  const email = mailtoLink(t.emailSubject);
  return (
    <div className="wrap">
      <PageHero
        crumb={t.crumb}
        badge={t.badge}
        title={t.title}
        actions={
          <>
            <ButtonLink href={email} arrow>
              {t.emailUs}
            </ButtonLink>
            <WhatsAppCta message={m.whatsappMessages.partner} />
          </>
        }
      >
        {t.intro}
      </PageHero>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <section aria-labelledby="receive-h" className="card p-[22px] md:p-7">
          <h2 id="receive-h" className="section-title mb-4 text-[21px]">
            {t.receiveTitle}
          </h2>
          <CheckList className="text-[15px] text-ink-2" items={t.receive} />
        </section>
        <section aria-labelledby="ask-h" className="card p-[22px] md:p-7">
          <h2 id="ask-h" className="section-title mb-4 text-[21px]">
            {t.askTitle}
          </h2>
          <CheckList className="text-[15px] text-ink-2" items={t.ask} />
        </section>
      </div>

      <p className="mt-5 max-w-[760px] text-[15px] text-ink-2">{t.note}</p>

      <CtaBand
        title={t.ctaTitle}
        actions={
          <>
            <ButtonLink href={email} variant="light" arrow>
              {fmt(t.ctaEmail, { email: site.email })}
            </ButtonLink>
            <WhatsAppCta message={m.whatsappMessages.partner} />
          </>
        }
      >
        {t.ctaText}
      </CtaBand>
    </div>
  );
}
