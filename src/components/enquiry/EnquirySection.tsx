import { Suspense } from "react";
import { enquiryTopics } from "@/content/enquiry";
import { site } from "@/content/site";
import { getSpecialities } from "@/content/specialities";
import { getI18n } from "@/i18n/server";
import { whatsappLink } from "@/lib/links";
import { CheckList } from "@/components/ui/blocks";
import { EnquiryForm, EnquiryFormFromUrl, type EnquiryFormText } from "./EnquiryForm";

/** Dark forest panel with the intro on the left and the form on the right. */
export async function EnquirySection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const { m } = await getI18n();
  const t = m.enquiry.section;
  // Saved values stay English (the team reads them); labels are in the page's language.
  const text: EnquiryFormText = {
    t: m.enquiry.form,
    topics: enquiryTopics.map((value, i) => ({ value, label: m.enquiry.topics[i] })),
    specialities: getSpecialities(m).map((s) => ({ value: s.value, label: s.name })),
    languages: m.enquiry.languages,
    privacyHref: "/privacy",
    email: site.email,
    reviewTime: m.site.reviewTime,
  };
  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="mt-10 grid gap-8 rounded-[var(--radius-panel)] bg-forest px-5 py-[26px] text-[#e7f3ee] md:p-9 lg:grid-cols-[0.9fr_1.1fr]"
    >
      <div>
        <Heading id="enquiry-heading" className="mb-2.5 text-[28px] font-bold tracking-[-0.02em] text-white">
          {t.title}
        </Heading>
        <p className="mb-3.5 text-[15.5px] text-mist">{t.intro}</p>
        <CheckList className="mb-[18px] text-[15px]" iconClassName="text-mint" items={t.points} />
        <div className="grid gap-1.5 text-[15px]">
          <span>
            {t.email}{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-white">
              {site.email}
            </a>
          </span>
          <span>
            {t.phone}{" "}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="font-semibold text-white"
            >
              {site.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
      <Suspense fallback={<EnquiryForm {...text} />}>
        <EnquiryFormFromUrl {...text} />
      </Suspense>
    </section>
  );
}
