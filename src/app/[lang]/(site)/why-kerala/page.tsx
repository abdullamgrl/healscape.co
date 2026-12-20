import type { Metadata } from "next";
import { BadgeCheck, HeartHandshake, Leaf, Palmtree, PlaneLanding } from "lucide-react";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { ArrowLink, ButtonLink } from "@/components/ui/buttons";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { CheckList, CtaBand, PageHero } from "@/components/ui/blocks";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return pageMetadata("/why-kerala", m.pages.whyKerala.metaTitle, m.pages.whyKerala.metaDescription);
}

/** Icons for the reasons, in the order of pages.whyKerala.reasons. */
const reasonIcons = [BadgeCheck, HeartHandshake, Palmtree, PlaneLanding];

export default async function WhyKeralaPage() {
  const { m, l } = await getI18n();
  const t = m.pages.whyKerala;
  return (
    <div className="wrap">
      <PageHero crumb={t.crumb} badge={t.badge} title={t.title}>
        {t.intro}
      </PageHero>

      <article className="card mt-9 grid items-start gap-5 border-ayur-line bg-ayur p-[22px] md:grid-cols-[auto_1fr] md:p-7">
        <span className="icon-tile h-[46px] w-[46px] rounded-xl bg-white text-ayur-ink">
          <Leaf size={22} aria-hidden="true" />
        </span>
        <div>
          <h2 className="mb-2 text-[22px] font-bold tracking-[-0.01em] text-forest">{t.ayurvedaTitle}</h2>
          <p className="mb-3 max-w-[760px] text-[15.5px] text-ink-2">{t.ayurvedaText}</p>
          <ArrowLink href={l("/specialities#wellness-ayurveda")}>{t.ayurvedaLink}</ArrowLink>
        </div>
      </article>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {t.reasons.map(({ title, text }, i) => {
          const Icon = reasonIcons[i];
          return (
            <article key={title} className="card p-[22px]">
              <span className="icon-tile mb-3.5">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h2 className="mb-2 text-[18px] font-bold text-forest">{title}</h2>
              <p className="text-[15px] text-ink-2">{text}</p>
            </article>
          );
        })}
      </div>

      <section aria-labelledby="family-h" className="mt-10 grid gap-7 rounded-[var(--radius-panel)] border border-line bg-white px-5 py-6 md:p-8 lg:grid-cols-2">
        <div>
          <h2 id="family-h" className="h2 mb-2.5">
            {t.familyTitle}
          </h2>
          <p className="text-ink-2">{t.familyText}</p>
        </div>
        <CheckList className="text-[15px] text-ink-2" items={t.familyPoints} />
      </section>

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
