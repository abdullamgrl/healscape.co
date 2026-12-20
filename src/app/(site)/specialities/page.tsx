import type { Metadata } from "next";
import { Check, Info } from "lucide-react";
import { specialities } from "@/content/specialities";
import { getSpecialist } from "@/content/specialists";
import { whatsappMessages } from "@/content/site";
import { enquiryLink } from "@/lib/links";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CtaBand, Note, PageHero } from "@/components/ui/blocks";
import { SpecialityIcon } from "@/components/ui/icons";
import { SpecialityTiles } from "@/components/specialities/SpecialityTiles";
import { SpecialistMini } from "@/components/specialities/SpecialistCard";

export const metadata: Metadata = {
  alternates: { canonical: "/specialities" },
  title: "Specialities",
  description:
    "HealScape coordinates care in Kerala, India for cancer, heart, orthopaedic and spine, neurological, kidney, liver and digestive, and women's health and fertility conditions, plus Ayurveda and wellness programmes.",
};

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

export default function SpecialitiesPage() {
  return (
    <div className="wrap">
      <PageHero crumb="Specialities" badge="Specialities" title="Specialist care in Kerala, planned before you travel.">
        We coordinate specialist reviews, treatment plans and travel for the areas below, plus Kerala&rsquo;s world-renowned
        Ayurveda and wellness programmes. Choose a speciality to see what we commonly help with and which reports to send.
      </PageHero>

      <SpecialityTiles anchorsOnly className="mt-9" />

      <Note className="mt-[22px]" icon={<Info size={20} className="mt-0.5 shrink-0" aria-hidden="true" />}>
        We match each case to specialists at accredited hospitals in Kerala, and confirm the doctor and hospital with you
        before anything is booked. Don&apos;t see your condition? Ask us anyway.
      </Note>

      {specialities.map((s) => {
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
            <ListColumn title="Commonly coordinated" items={s.coordinated} light={wellness} />
            <ListColumn title="Reports that help us" items={s.reports} light={wellness} />
          </div>
          {s.specialistIds?.map((id) => {
            const specialist = getSpecialist(id);
            return specialist ? <SpecialistMini key={id} specialist={specialist} /> : null;
          })}
          <div className="mt-[18px] flex flex-wrap gap-2.5 max-sm:[&_.btn]:flex-[1_1_100%]">
            <ButtonLink href={enquiryLink({ speciality: s.name })} arrow>
              Enquire about {s.name}
            </ButtonLink>
            <WhatsAppButton message={`Hello HealScape, I'd like to enquire about ${s.name} in Kerala.`} outline>
              Ask on WhatsApp
            </WhatsAppButton>
          </div>
        </section>
        );
      })}

      <p className="mt-3 text-[13.5px] text-ink-muted">
        Lists show examples, not every condition or procedure. Suitability for any treatment is decided by the treating
        specialist after reviewing your case. Organ transplants are not currently offered.
      </p>

      <CtaBand
        title="Not sure which speciality you need?"
        actions={
          <>
            <ButtonLink href="/enquiry" variant="light" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.specialist} />
          </>
        }
      >
        Send us your reports and we&apos;ll work out the right specialist for your case, with no obligation to travel.
      </CtaBand>
    </div>
  );
}
