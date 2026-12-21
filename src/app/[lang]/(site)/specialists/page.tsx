import type { Metadata } from "next";
import { Handshake } from "lucide-react";
import { getSpecialists } from "@/content/specialists";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { ButtonLink } from "@/components/ui/buttons";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { CtaBand, Note, PageHero } from "@/components/ui/blocks";
import { JsonLd } from "@/components/ui/JsonLd";
import { specialistsData } from "@/lib/structured-data";
import { SpecialistCard } from "@/components/specialities/SpecialistCard";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return pageMetadata("/specialists", m.pages.specialists.metaTitle, m.pages.specialists.metaDescription);
}

export default async function SpecialistsPage() {
  const { m, l } = await getI18n();
  const t = m.pages.specialists;
  return (
    <div className="wrap">
      <JsonLd data={specialistsData(getSpecialists(m))} />
      <PageHero crumb={t.crumb} badge={t.badge} title={t.title}>
        {t.intro}
      </PageHero>

      <div className="mt-9 grid max-w-[860px] gap-[18px]">
        {getSpecialists(m).map((s) => (
          <SpecialistCard key={s.id} specialist={s} />
        ))}
      </div>

      <Note className="mt-7 max-w-[860px]" icon={<Handshake size={20} className="mt-0.5 shrink-0" aria-hidden="true" />}>
        <strong>{t.noteTitle}</strong> {t.noteText}
      </Note>

      <CtaBand
        title={t.ctaTitle}
        actions={
          <>
            <ButtonLink href={l("/enquiry")} variant="light" arrow>
              {m.common.startEnquiry}
            </ButtonLink>
            <WhatsAppCta message={m.whatsappMessages.specialist} />
          </>
        }
      >
        {t.ctaText}
      </CtaBand>
    </div>
  );
}
