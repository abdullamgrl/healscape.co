import type { Metadata } from "next";
import { Handshake } from "lucide-react";
import { specialists } from "@/content/specialists";
import { whatsappMessages } from "@/content/site";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CtaBand, Note, PageHero } from "@/components/ui/blocks";
import { SpecialistCard } from "@/components/specialities/SpecialistCard";

export const metadata: Metadata = {
  alternates: { canonical: "/specialists" },
  title: "Our Specialists",
  description:
    "The consulting specialists HealScape works with for first opinions and online consultations, including our consulting medical oncologist.",
};

export default function SpecialistsPage() {
  return (
    <div className="wrap">
      <PageHero crumb="Specialists" badge="Our Specialists" title="Specialists who review your case.">
        Your reports are reviewed by qualified specialists in Kerala. We only name a specialist here once they have agreed
        to work with HealScape.
      </PageHero>

      <div className="mt-9 grid max-w-[860px] gap-[18px]">
        {specialists.map((s) => (
          <SpecialistCard key={s.id} specialist={s} />
        ))}
      </div>

      <Note className="mt-7 max-w-[860px]" icon={<Handshake size={20} className="mt-0.5 shrink-0" aria-hidden="true" />}>
        <strong>More specialists are joining.</strong> We are finalising agreements with leading specialists across all
        six of our specialities. For other specialities today, we match your case to specialists at accredited hospitals
        in Kerala and confirm the doctor with you before anything is booked.
      </Note>

      <CtaBand
        title="Want a specialist's opinion?"
        actions={
          <>
            <ButtonLink href="/enquiry" variant="light" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.specialist} />
          </>
        }
      >
        Send us your reports and we&apos;ll arrange a review by the right specialist, with no obligation to travel.
      </CtaBand>
    </div>
  );
}
