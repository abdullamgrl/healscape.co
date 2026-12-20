import type { Metadata } from "next";
import { Check, Info } from "lucide-react";
import { getSpecialities } from "@/content/specialities";
import { getSpecialist } from "@/content/specialists";
import { fmt } from "@/i18n/messages";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { enquiryLink } from "@/lib/links";
import { ButtonLink } from "@/components/ui/buttons";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { CtaBand, Note, PageHero } from "@/components/ui/blocks";
import { SpecialityIcon } from "@/components/ui/icons";
import { SpecialityTiles } from "@/components/specialities/SpecialityTiles";
import { SpecialistMini } from "@/components/specialities/SpecialistCard";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return pageMetadata("/specialities", m.pages.specialities.metaTitle, m.pages.specialities.metaDescription);
}

function ListColumn({ title, items, light }: { title: string; items: string[]; light?: boolean }) {
  return (
    <div className={`rounded-xl px-[18px] py-4 ${light ? "bg-white" : "bg-page"}`}>
      <h3 className="mb-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-forest">{title}</h3>
      <ul className="grid gap-[7px] text-[15px] text-ink-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check size={14} strokeWidth={3} className="mt-1 shrink-0 text-emerald-text" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function SpecialitiesPage() {
  const { m, l, locale } = await getI18n();
  const t = m.pages.specialities;
  return (
    <div className="wrap">
      <PageHero crumb={t.crumb} badge={t.badge} title={t.title}>
        {t.intro}
      </PageHero>

      <SpecialityTiles anchorsOnly className="mt-9" />

      <Note className="mt-[22px]" icon={<Info size={20} className="mt-0.5 shrink-0" aria-hidden="true" />}>
        {t.note}
      </Note>

      {getSpecialities(m).map((s) => {
        const wellness = s.kind === "wellness";
        return (
        <section
          key={s.id}
          id={s.id}
          aria-labelledby={`${s.id}-h`}
          className={`mt-7 scroll-mt-[90px] rounded-[var(--radius-panel)] border ${wellness ? "border-ayur-line bg-ayur" : "border-line bg-white"} px-[18px] py-[22px] md:px-[30px] md:py-7`}
        >
          <div className="mb-2.5 flex items-center gap-3.5">
            <span className={`icon-tile h-[46px] w-[46px] rounded-xl ${wellness ? "bg-white text-ayur-ink" : ""}`}>
              <SpecialityIcon id={s.id} size={22} />
            </span>
            <h2 id={`${s.id}-h`} className="text-2xl font-bold leading-tight tracking-[-0.02em] text-forest">
              {s.name}
              <small className="block text-sm font-medium tracking-normal text-ink-muted">{s.covers}</small>
            </h2>
          </div>
          <p className="mb-[18px] max-w-[780px] text-ink-2">{s.description}</p>
          <div className="grid gap-4 md:grid-cols-2">
            <ListColumn title={t.coordinated} items={s.coordinated} light={wellness} />
            <ListColumn title={t.reports} items={s.reports} light={wellness} />
          </div>
          {s.specialistIds?.map((id) => {
            const specialist = getSpecialist(m, id);
            return specialist ? <SpecialistMini key={id} specialist={specialist} /> : null;
          })}
          <div className="mt-[18px] flex flex-wrap gap-2.5 max-sm:[&_.btn]:flex-[1_1_100%]">
            <ButtonLink href={enquiryLink({ speciality: s.value, locale })} arrow>
              {fmt(t.enquireAbout, { name: s.name })}
            </ButtonLink>
            <WhatsAppCta message={fmt(m.whatsappMessages.speciality, { name: s.name })} outline>
              {m.common.askOnWhatsApp}
            </WhatsAppCta>
          </div>
        </section>
        );
      })}

      <p className="mt-3 text-[13.5px] text-ink-muted">{t.footnote}</p>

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
