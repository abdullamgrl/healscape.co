import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { feePolicies, weDo, weDoNot } from "@/content/fees";
import { whatsappMessages } from "@/content/site";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CtaBand, PageHero } from "@/components/ui/blocks";

export const metadata: Metadata = {
  alternates: { canonical: "/fees" },
  title: "Fees & Transparency",
  description:
    "How HealScape handles fees, cost estimates, medical records and translation, and what we do and do not do. Every fee is explained before you commit.",
};

export default function FeesPage() {
  return (
    <div className="wrap">
      <PageHero crumb="Fees & Transparency" badge="Fees & Transparency" title="Every fee explained before you commit.">
        You see every fee before you commit to anything, and your records go only to the doctors involved in your case.
        Here is how we handle fees, privacy and ethics.
      </PageHero>

      <section aria-labelledby="fees-h" className="mt-10">
        <h2 id="fees-h" className="section-title mb-4">
          How we handle fees, records and decisions
        </h2>
        <div className="card overflow-hidden">
          <table className="w-full border-collapse text-left text-[15px] max-sm:block">
            <thead className="max-sm:sr-only bg-strip text-[13px] uppercase tracking-[0.06em] text-forest">
              <tr>
                <th scope="col" className="px-5 py-3 font-bold sm:w-[220px]">
                  Area
                </th>
                <th scope="col" className="px-5 py-3 font-bold">
                  How HealScape handles it
                </th>
              </tr>
            </thead>
            <tbody className="max-sm:block">
              {feePolicies.map((row) => (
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
        <p className="mt-3 text-[13.5px] text-ink-muted">
          The treating hospital confirms the final plan and cost after examining you in person.
        </p>
      </section>

      <section aria-labelledby="scope-h" className="mt-10">
        <h2 id="scope-h" className="section-title mb-2">
          What HealScape does, and does not do
        </h2>
        <p className="mb-4 max-w-[720px] text-ink-2">
          HealScape coordinates care; doctors and hospitals provide it. Every clinical decision is made by qualified
          specialists and accredited hospitals.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-[22px]">
            <h3 className="mb-3 text-[17px] font-bold text-forest">HealScape does</h3>
            <ul className="grid gap-2.5 text-[15px] text-ink-2">
              {weDo.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check size={16} strokeWidth={3} className="mt-1 shrink-0 text-emerald-text" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-[22px]">
            <h3 className="mb-3 text-[17px] font-bold text-forest">HealScape does not</h3>
            <ul className="grid gap-2.5 text-[15px] text-ink-2">
              {weDoNot.map((item) => (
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
        title="Questions about fees?"
        actions={
          <>
            <ButtonLink href="/enquiry" variant="light" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.general} />
          </>
        }
      >
        Ask us anything before you commit. We&apos;ll explain the fees that apply to your case in advance.
      </CtaBand>
    </div>
  );
}
