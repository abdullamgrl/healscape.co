import type { Metadata } from "next";
import { site, whatsappMessages } from "@/content/site";
import { mailtoLink } from "@/lib/links";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CheckList, CtaBand, PageHero } from "@/components/ui/blocks";

export const metadata: Metadata = {
  alternates: { canonical: "/partners" },
  title: "For Hospitals & Doctors",
  description:
    "Partner with HealScape: receive prepared international patients with organised case files, a clear plan, and travel and family logistics handled.",
};

export default function PartnersPage() {
  const email = mailtoLink("Partnership enquiry: hospital or specialist");
  return (
    <div className="wrap">
      <PageHero
        crumb="For Hospitals & Doctors"
        badge="For Hospitals & Doctors"
        title="Prepared international patients, ready for your team."
        actions={
          <>
            <ButtonLink href={email} arrow>
              Email us about partnering
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.partner} />
          </>
        }
      >
        HealScape brings hospitals and specialists international patients who arrive prepared: reports collected and
        organised, the case already discussed, and travel and family logistics handled.
      </PageHero>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <section aria-labelledby="receive-h" className="card p-[22px] md:p-7">
          <h2 id="receive-h" className="section-title mb-4 text-[21px]">
            What partners receive
          </h2>
          <CheckList
            className="text-[15px] text-ink-2"
            items={[
              "Complete, organised case files before any consultation",
              "Patients who arrive with a clear plan, visa and accommodation arranged",
              "A coordinator who handles communication, translation support and family needs",
              "Follow-up support for the patient after discharge",
            ]}
          />
        </section>
        <section aria-labelledby="ask-h" className="card p-[22px] md:p-7">
          <h2 id="ask-h" className="section-title mb-4 text-[21px]">
            What we ask of partners
          </h2>
          <CheckList
            className="text-[15px] text-ink-2"
            items={[
              "A named specialist or team for case reviews, with typical response times",
              "Availability for scheduled video consultations",
              "Transparent cost estimates the patient can rely on",
              "Permission to name the partner hospital or specialist on our website",
            ]}
          />
        </section>
      </div>

      <p className="mt-5 max-w-[760px] text-[15px] text-ink-2">
        HealScape coordinates care and never makes clinical decisions. Every diagnosis, treatment decision and final cost
        is confirmed by the treating specialist and hospital.
      </p>

      <CtaBand
        title="Interested in working with us?"
        actions={
          <>
            <ButtonLink href={email} variant="light" arrow>
              Email {site.email}
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.partner} />
          </>
        }
      >
        We&apos;re formalising agreements with leading specialists and accredited hospitals across six specialities.
      </CtaBand>
    </div>
  );
}
