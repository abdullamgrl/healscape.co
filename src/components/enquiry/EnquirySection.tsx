import { Suspense } from "react";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { CheckList } from "@/components/ui/blocks";
import { EnquiryForm, EnquiryFormFromUrl } from "./EnquiryForm";

/** Dark forest panel with the intro on the left and the form on the right. */
export function EnquirySection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="mt-10 grid gap-8 rounded-[var(--radius-panel)] bg-forest px-5 py-[26px] text-[#e7f3ee] md:p-9 lg:grid-cols-[0.9fr_1.1fr]"
    >
      <div>
        <Heading id="enquiry-heading" className="mb-2.5 text-[28px] font-bold tracking-[-0.02em] text-white">
          Start your enquiry
        </Heading>
        <p className="mb-3.5 text-[15.5px] text-mist">
          Tell us a little about your concerns and your preferred language. We&apos;ll reply with next steps and let you
          know which reports to send.
        </p>
        <CheckList
          className="mb-[18px] text-[15px]"
          iconClassName="text-mint"
          items={[
            "No obligation to travel",
            "Fees explained before you book anything",
            "Your records shared only with the doctors involved",
          ]}
        />
        <div className="grid gap-1.5 text-[15px]">
          <span>
            Email:{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-white">
              {site.email}
            </a>
          </span>
          <span>
            WhatsApp / Phone:{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-white">
              {site.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
      <Suspense fallback={<EnquiryForm />}>
        <EnquiryFormFromUrl />
      </Suspense>
    </section>
  );
}
