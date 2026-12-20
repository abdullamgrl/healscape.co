import type { Metadata } from "next";
import { BadgeCheck, HeartHandshake, Leaf, Palmtree, PlaneLanding, type LucideIcon } from "lucide-react";
import { whatsappMessages } from "@/content/site";
import { ArrowLink, ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CheckList, CtaBand, PageHero } from "@/components/ui/blocks";

export const metadata: Metadata = {
  alternates: { canonical: "/why-kerala" },
  title: "Why Kerala",
  description:
    "Why international patients choose Kerala, India: the home of Ayurveda, JCI- and NABH-accredited hospitals, a highly trained nursing workforce, a calm setting for recovery and direct flights from the Gulf.",
};

const reasons: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Accredited hospitals",
    text: "HealScape works with JCI- and NABH-accredited hospitals, so your care follows recognised international and national quality standards.",
    icon: BadgeCheck,
  },
  {
    title: "Nursing depth",
    text: "Kerala is known for its large, highly trained nursing workforce, which matters most when treatment and recovery take weeks rather than days.",
    icon: HeartHandshake,
  },
  {
    title: "A calm place to recover",
    text: "Coastal and backwater surroundings offer a quieter stay for patients and families than a busy metropolitan city.",
    icon: Palmtree,
  },
  {
    title: "Easy to reach",
    text: "Cochin International Airport connects Kerala directly to the Gulf and the wider world, with short transfers to hospitals in and around Kochi.",
    icon: PlaneLanding,
  },
];

export default function WhyKeralaPage() {
  return (
    <div className="wrap">
      <PageHero crumb="Why Kerala" badge="Why Kerala" title="Accredited care, in a calm place to recover.">
        Kerala combines internationally accredited hospitals, centuries of Ayurveda tradition and a peaceful setting for
        recovery. That suits patients who need weeks rather than days of care, and the families who travel with them.
      </PageHero>

      <article className="card mt-9 grid items-start gap-5 border-ayur-line bg-ayur p-[22px] md:grid-cols-[auto_1fr] md:p-7">
        <span className="icon-tile h-[46px] w-[46px] rounded-xl bg-white text-ayur-ink">
          <Leaf size={22} aria-hidden="true" />
        </span>
        <div>
          <h2 className="mb-2 text-[22px] font-bold tracking-[-0.01em] text-forest">The home of Ayurveda</h2>
          <p className="mb-3 max-w-[760px] text-[15.5px] text-ink-2">
            Kerala is known worldwide for authentic Ayurveda and wellness, with healing traditions passed down for
            centuries and Ayurveda centres classified by Kerala Tourism. We coordinate Panchakarma, rejuvenation and
            wellness programmes at centres run by qualified Ayurveda doctors, and recovery stays after hospital
            treatment with your doctor&apos;s approval. Ayurveda complements medical care; it does not replace treatment
            for serious conditions.
          </p>
          <ArrowLink href="/specialities#wellness-ayurveda">Explore Wellness &amp; Ayurveda</ArrowLink>
        </div>
      </article>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {reasons.map(({ title, text, icon: Icon }) => (
          <article key={title} className="card p-[22px]">
            <span className="icon-tile mb-3.5">
              <Icon size={20} aria-hidden="true" />
            </span>
            <h2 className="mb-2 text-[18px] font-bold text-forest">{title}</h2>
            <p className="text-[15px] text-ink-2">{text}</p>
          </article>
        ))}
      </div>

      <section aria-labelledby="family-h" className="mt-10 grid gap-7 rounded-[var(--radius-panel)] border border-line bg-white px-5 py-6 md:p-8 lg:grid-cols-2">
        <div>
          <h2 id="family-h" className="h2 mb-2.5">
            Planned around you and your family
          </h2>
          <p className="text-ink-2">
            Travelling for treatment is a big step. We plan the practical side so you can focus on getting better, and so
            the people with you are looked after too.
          </p>
        </div>
        <CheckList
          className="text-[15px] text-ink-2"
          items={[
            "Medical visa assistance for you and your companion",
            "Flights booked as part of your package",
            "Admission dates confirmed before you fly",
            "Airport pickup and transfers in Kochi",
            "Accommodation or recovery stays close to your hospital",
            "A coordinator who supports you and your family throughout",
          ]}
        />
      </section>

      <CtaBand
        title="Considering treatment in Kerala?"
        actions={
          <>
            <ButtonLink href="/enquiry" variant="light" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.general} />
          </>
        }
      >
        Get a specialist review, a clear plan and a package quote from home, before you decide to travel.
      </CtaBand>
    </div>
  );
}
