import type { Metadata } from "next";
import { faqGroups } from "@/content/faqs";
import { whatsappMessages } from "@/content/site";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CtaBand, PageHero } from "@/components/ui/blocks";
import { FaqList } from "@/components/ui/FaqList";

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  title: "Frequently Asked Questions",
  description:
    "Answers about HealScape: how coordination works, which reports to send, consultations in your language, fees, travel, family support and privacy.",
};

export default function FaqPage() {
  return (
    <div className="wrap">
      <PageHero crumb="FAQ" badge="FAQ" title="Frequently asked questions.">
        Coordination, reports, consultations, fees, travel and privacy. Can&apos;t find your answer? Ask us on WhatsApp
        or by email.
      </PageHero>

      <nav aria-label="FAQ topics" className="mt-7 flex flex-wrap gap-2">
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
        title="Still have a question?"
        actions={
          <>
            <ButtonLink href="/enquiry" variant="light" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.general} />
          </>
        }
      >
        Message us and a coordinator will reply with clear next steps.
      </CtaBand>
    </div>
  );
}
