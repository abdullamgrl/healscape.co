import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { feesPageShown } from "@/content/site";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { ButtonLink } from "@/components/ui/buttons";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { CtaBand, PageHero } from "@/components/ui/blocks";

export async function generateMetadata(): Promise<Metadata> {
  const { m } = await getI18n();
  return {
    ...(await pageMetadata("/fees", m.pages.fees.metaTitle, m.pages.fees.metaDescription)),
    ...(feesPageShown ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function FeesPage() {
  const { m, l } = await getI18n();
  const t = m.pages.fees;
  return (
    <div className="wrap">
      <PageHero crumb={t.crumb} badge={t.badge} title={t.title}>
        {t.intro}
      </PageHero>

      <section aria-labelledby="fees-h" className="mt-10">
        <h2 id="fees-h" className="section-title mb-4">
          {t.tableTitle}
        </h2>
        <div className="card overflow-hidden">
          <table className="w-full border-collapse text-start text-[15px] max-sm:block">
            <thead className="max-sm:sr-only bg-strip text-[13px] uppercase tracking-[0.06em] text-forest">
              <tr>
                <th scope="col" className="px-5 py-3 font-bold sm:w-[220px]">
                  {t.colArea}
                </th>
                <th scope="col" className="px-5 py-3 font-bold">
                  {t.colHow}
                </th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {m.fees.policies.map((row) => (
                <tr key={row.area} className="border-t border-line align-top first:border-t-0 sm:first:border-t max-sm:grid max-sm:py-2">
                  <th scope="row" className="px-5 pt-3 font-semibold text-forest sm:py-3.5">
                    {row.area}
                  </th>
                  <td className="px-5 pb-3 text-ink-2 sm:py-3.5">{row.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[13.5px] text-ink-muted">{t.tableNote}</p>
      </section>

      <section aria-labelledby="scope-h" className="mt-10">
        <h2 id="scope-h" className="section-title mb-2">
          {t.scopeTitle}
        </h2>
        <p className="mb-4 max-w-[720px] text-ink-2">{t.scopeText}</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-[22px]">
            <h3 className="mb-3 text-[17px] font-bold text-forest">{t.does}</h3>
            <ul className="grid gap-2.5 text-[15px] text-ink-2">
              {m.fees.weDo.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-emerald-text" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-[22px]">
            <h3 className="mb-3 text-[17px] font-bold text-forest">{t.doesNot}</h3>
            <ul className="grid gap-2.5 text-[15px] text-ink-2">
              {m.fees.weDoNot.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X size={16} strokeWidth={3} className="mt-1 shrink-0 text-[#a2321f]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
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
