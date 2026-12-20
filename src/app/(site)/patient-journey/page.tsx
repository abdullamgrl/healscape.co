import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenText, ClipboardList, FileScan, History, Info, Pill, UsersRound, type LucideIcon } from "lucide-react";
import { journeyPhases, preparationItems } from "@/content/journey";
import { whatsappMessages } from "@/content/site";
import { ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CtaBand, Note, PageHero } from "@/components/ui/blocks";

export const metadata: Metadata = {
  alternates: { canonical: "/patient-journey" },
  title: "Patient Journey",
  description:
    "What happens when you contact HealScape: 9 clear steps in 3 phases, from your first message to follow-up at home. Plan and estimate before you decide to travel.",
};

const prepIcons: Record<(typeof preparationItems)[number]["icon"], LucideIcon> = {
  passport: BookOpenText,
  reports: ClipboardList,
  scan: FileScan,
  pill: Pill,
  history: History,
  companion: UsersRound,
};

export default function PatientJourneyPage() {
  return (
    <div className="wrap">
      <PageHero
        crumb="Patient Journey"
        badge="Your Patient Journey"
        title="From your first message to follow-up at home."
        actions={
          <>
            <ButtonLink href="/enquiry" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.journey} />
          </>
        }
      >
        Here&apos;s exactly what happens when you contact HealScape: what you do, what we do, and when. The first two
        phases happen from home, so you have a clear plan and a package quote before deciding to travel. If you go ahead,
        we arrange your visa, travel and accommodation.
      </PageHero>

      <div className="mt-[22px] flex flex-wrap gap-2.5">
        {[
          ["9", "clear steps"],
          ["3", "phases"],
          ["1", "coordinator for your case"],
        ].map(([n, label]) => (
          <span key={label} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm text-ink-2">
            <strong className="text-forest">{n}</strong> {label}
          </span>
        ))}
      </div>

      {/* Phase overview */}
      <div className="mb-3 mt-11 grid gap-4 md:grid-cols-3">
        {journeyPhases.map((phase) => (
          <Link
            key={phase.id}
            href={`#${phase.id}`}
            className="card block px-[22px] py-5 text-inherit no-underline transition hover:-translate-y-0.5 hover:border-emerald"
          >
            <span className="eyebrow">{phase.label}</span>
            <h2 className="mb-1.5 mt-1 text-[19px] font-bold tracking-[-0.01em] text-forest">{phase.title}</h2>
            <p className="text-[14.5px] text-ink-2">{phase.summary}</p>
            <div className="mt-2.5 text-[13.5px] text-ink-muted">{phase.stepRange}</div>
          </Link>
        ))}
      </div>

      {journeyPhases.map((phase, phaseIndex) => (
        <div key={phase.id}>
          {phaseIndex === 2 && (
            <Note tone="amber" className="mb-2 mt-[22px]" icon={<Info size={20} className="mt-0.5 shrink-0" aria-hidden="true" />}>
              <strong>You can stop at any point before travel.</strong> Phases 1 and 2 happen from home, and there&apos;s
              no obligation to continue.
            </Note>
          )}
          <section id={phase.id} aria-labelledby={`${phase.id}-h`} className="mt-11">
            <div className="mb-[18px] flex flex-wrap items-baseline gap-3.5">
              <span className="eyebrow text-[13px]">
                {phase.label} &bull; {phase.stepRange}
              </span>
              <h2 id={`${phase.id}-h`} className="h2">
                {phase.title}
              </h2>
            </div>
            <ol className="relative grid gap-4 before:absolute before:bottom-2.5 before:left-[19px] before:top-2.5 before:w-0.5 before:bg-[#cfe2d9] md:before:left-[23px]">
              {phase.steps.map((step) => (
                <li key={step.number} className="relative grid grid-cols-[40px_1fr] gap-3 md:grid-cols-[48px_1fr] md:gap-[18px]">
                  <span
                    aria-hidden="true"
                    className="relative z-[1] grid h-10 w-10 place-items-center rounded-full bg-forest text-sm font-bold text-white shadow-[0_0_0_5px_var(--color-page)] md:h-12 md:w-12 md:text-[15px]"
                  >
                    {step.number}
                  </span>
                  <div className="card p-4 md:px-[22px] md:py-5">
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2.5">
                      <h3 className="text-lg font-bold text-forest">
                        <span className="sr-only">Step {step.number}: </span>
                        {step.title}
                      </h3>
                      {step.chip && (
                        <span className="whitespace-nowrap rounded-full border border-[#cce2d7] bg-strip px-2.5 py-0.5 text-[12.5px] font-semibold text-emerald-text">
                          {step.chip}
                        </span>
                      )}
                    </div>
                    <p className="mb-3.5 text-[15px] text-ink-2">{step.text}</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        ["You", step.you],
                        ["HealScape", step.us],
                      ].map(([who, text]) => (
                        <div key={who} className="rounded-[10px] bg-page px-3.5 py-3 text-sm text-ink-2">
                          <strong className="mb-1 block text-xs uppercase tracking-[0.06em] text-forest">{who}</strong>
                          {text}
                        </div>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      ))}

      {/* What to prepare */}
      <section id="prepare" aria-labelledby="prep-h" className="mt-[52px]">
        <h2 id="prep-h" className="h2 mb-1.5">
          What to prepare
        </h2>
        <p className="mb-[18px] max-w-[720px] text-[15.5px] text-ink-2">
          Having these ready speeds up your review and makes travel smoother. Don&apos;t worry if something&apos;s
          missing; we&apos;ll tell you what matters for your case.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preparationItems.map((item) => {
            const Icon = prepIcons[item.icon];
            return (
              <article key={item.title} className="card p-5">
                <span className="icon-tile mb-3">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mb-1.5 text-[16.5px] font-bold text-forest">{item.title}</h3>
                <p className="text-[14.5px] text-ink-2">{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Ready to start with step 01?"
        actions={
          <>
            <ButtonLink href="/enquiry" variant="light" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.journey} />
          </>
        }
      >
        Send us a message and your reports. We&apos;ll take it from there, with no obligation to travel.
      </CtaBand>
    </div>
  );
}
