import type { Metadata } from "next";
import { ClipboardCheck, Hospital, Luggage, Plane, Send, Video } from "lucide-react";
import { getHowItWorks } from "@/content/journey";
import { getHomeFaqs } from "@/content/faqs";
import { site } from "@/content/site";
import { getSpecialist } from "@/content/specialists";
import { fmt } from "@/i18n/messages";
import { pageMetadata } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";
import { enquiryLink } from "@/lib/links";
import { ArrowLink, ButtonLink } from "@/components/ui/buttons";
import { WhatsAppCta } from "@/components/ui/WhatsAppCta";
import { CheckList } from "@/components/ui/blocks";
import { FaqList } from "@/components/ui/FaqList";
import { SpecialityTiles } from "@/components/specialities/SpecialityTiles";
import { SpecialistCard } from "@/components/specialities/SpecialistCard";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { PackageSection } from "@/components/home/PackageSection";
import { WhyKeralaSection } from "@/components/home/WhyKeralaSection";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/", undefined, undefined);
}

const stepIcons = { send: Send, video: Video, plan: ClipboardCheck, plane: Plane };

export default async function HomePage() {
  const { m, l, locale } = await getI18n();
  const t = m.pages.home;
  const oncologist = getSpecialist(m, "prem-ravi-varma");

  return (
    <div className="wrap">
      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        <div>
          <div className="badge">{t.badge}</div>
          <h1 className="h1 mb-[18px]">
            {t.titleLines.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>
          <p className="lede mb-[26px] max-w-[540px]">{t.lede}</p>
          <div className="flex flex-wrap items-center gap-3 max-sm:[&_.btn]:flex-[1_1_100%]">
            <ButtonLink href="#enquiry" arrow>
              {m.common.startEnquiry}
            </ButtonLink>
            <WhatsAppCta message={m.whatsappMessages.general} />
          </div>
          <p className="mt-3.5 text-sm text-ink-muted">{fmt(t.heroNote, { reviewTime: m.site.reviewTime })}</p>
        </div>

        <aside id="how-it-works" aria-labelledby="how-heading">
          <h2 id="how-heading" className="mb-3 text-base font-bold text-forest">
            {t.howItWorks}
          </h2>
          <ol className="flex flex-col gap-2.5">
            {getHowItWorks(m).map((step, i) => {
              const Icon = stepIcons[step.icon];
              return (
                <li key={step.title} className="card flex items-center gap-3.5 rounded-xl px-4 py-3.5">
                  <span className="min-w-[22px] text-[13px] font-bold text-emerald-text">0{i + 1}</span>
                  <span className="icon-tile">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <strong className="block text-[15px] text-forest">{step.title}</strong>
                    <span className="text-sm text-ink-muted">{step.text}</span>
                  </div>
                </li>
              );
            })}
          </ol>
          <ArrowLink href={l("/patient-journey")} className="mt-3.5">
            {t.fullJourney}
          </ArrowLink>
        </aside>
      </section>

      <PackageSection />

      <WhyKeralaSection />

      {/* Consult in your language */}
      <section
        id="consult"
        aria-labelledby="consult-heading"
        className="mt-10 grid items-center gap-7 rounded-[var(--radius-panel)] border border-line bg-white px-5 py-6 md:p-8 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <div>
          <span className="badge">{t.consultBadge}</span>
          <h2 id="consult-heading" className="h2 mb-2.5">
            {t.consultTitle}
          </h2>
          <p className="mb-4 max-w-[560px] text-ink-2">{t.consultText}</p>
          <CheckList className="mb-5 text-[15px] text-ink-2" items={t.consultPoints} />
          <div className="flex flex-wrap items-center gap-3 max-sm:[&_.btn]:flex-[1_1_100%]">
            <ButtonLink href={enquiryLink({ topic: "Request a video consultation", path: "/", locale })} arrow>
              {t.requestConsultation}
            </ButtonLink>
            <WhatsAppCta message={m.whatsappMessages.consultation} outline>
              {m.common.askOnWhatsApp}
            </WhatsAppCta>
          </div>
          <p className="mt-3 text-[13.5px] text-ink-muted">{t.consultNote}</p>
        </div>
        <div aria-hidden="true" className="grid gap-3 rounded-2xl bg-forest p-5 text-[#e7f3ee]">
          <div className="flex items-center justify-between text-[13px] text-[#a9cfc0]">
            <span className="inline-flex items-center gap-1.5 before:h-2 before:w-2 before:rounded-full before:bg-mint">
              {t.demoLive}
            </span>
            <span>{t.demoVideo}</span>
          </div>
          <div className="rounded-xl bg-white/[0.08] px-3.5 py-3 text-[14.5px]">
            <small className="mb-1 block text-xs text-[#a9cfc0]">{t.demoPatient}</small>
            <span lang="ar" dir="rtl" className="block text-start">
              أشعر بألم في صدري عند صعود الدرج.
            </span>
            <span className="mt-1.5 block border-t border-dashed border-white/20 pt-1.5 text-white">
              {t.demoDoctorHears}
            </span>
          </div>
          <div className="rounded-xl bg-white/[0.08] px-3.5 py-3 text-[14.5px]">
            <small className="mb-1 block text-xs text-[#a9cfc0]">{t.demoDoctor}</small>
            {t.demoDoctorSays}
            <span lang="ar" dir="rtl" className="mt-1.5 block border-t border-dashed border-white/20 pt-1.5 text-start text-white">
              يسمع المريض: منذ متى تشعر بهذا الألم؟
            </span>
          </div>
          <div className="text-center text-[12.5px] text-[#a9cfc0]">{t.demoExample}</div>
        </div>
      </section>

      {/* Specialities */}
      <section id="specialities" aria-labelledby="spec-heading" className="mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 id="spec-heading" className="section-title mb-1">
              {t.specTitle}
            </h2>
            <p className="text-[15.5px] text-ink-2">{t.specText}</p>
          </div>
          <ArrowLink href={l("/specialities")}>{t.viewAllSpecialities}</ArrowLink>
        </div>
        <SpecialityTiles />
      </section>

      {/* How we help */}
      <section id="services" aria-labelledby="services-heading" className="mt-10">
        <h2 id="services-heading" className="section-title mb-4">
          {t.helpTitle}
        </h2>
        <div className="grid gap-[18px] lg:grid-cols-[1.45fr_1fr_1fr]">
          {oncologist && <SpecialistCard specialist={oncologist} enquiryPath="/" />}
          <article className="card flex flex-col p-[22px]">
            <span className="icon-tile mb-3.5">
              <Hospital size={20} aria-hidden="true" />
            </span>
            <h3 className="mb-2 text-[17px] font-bold text-forest">{t.hospitalTitle}</h3>
            <p className="mb-4 text-[15px] text-ink-2">{t.hospitalText}</p>
            {/* When partner hospitals agree to be named, list them here. */}
            <ArrowLink href={enquiryLink({ topic: "Hospital & specialist options", path: "/", locale })} className="mt-auto">
              {t.hospitalLink}
            </ArrowLink>
          </article>
          <article className="card flex flex-col p-[22px]">
            <span className="icon-tile mb-3.5">
              <Luggage size={20} aria-hidden="true" />
            </span>
            <h3 className="mb-2 text-[17px] font-bold text-forest">{t.travelTitle}</h3>
            <p className="mb-4 text-[15px] text-ink-2">{t.travelText}</p>
            <ArrowLink href="#package" className="mt-auto">
              {t.travelLink}
            </ArrowLink>
          </article>
        </div>
      </section>

      <EnquirySection />

      {/* FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="card mt-10 px-[18px] py-[22px] md:px-[30px] md:py-7"
      >
        <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="faq-heading" className="section-title">
            {t.faqTitle}
          </h2>
          <ArrowLink href={l("/faq")}>{t.allQuestions}</ArrowLink>
        </div>
        <FaqList faqs={getHomeFaqs(m, { phone: site.phoneDisplay, email: site.email })} openFirst />
      </section>
    </div>
  );
}
