import type { Metadata } from "next";
import { ClipboardCheck, Hospital, Luggage, Plane, Send, Video } from "lucide-react";
import { howItWorks } from "@/content/journey";
import { homeFaqs } from "@/content/faqs";
import { site, whatsappMessages } from "@/content/site";
import { getSpecialist } from "@/content/specialists";
import { enquiryLink } from "@/lib/links";
import { ArrowLink, ButtonLink, WhatsAppButton } from "@/components/ui/buttons";
import { CheckList } from "@/components/ui/blocks";
import { FaqList } from "@/components/ui/FaqList";
import { SpecialityTiles } from "@/components/specialities/SpecialityTiles";
import { SpecialistCard } from "@/components/specialities/SpecialistCard";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { PackageSection } from "@/components/home/PackageSection";
import { WhyKeralaSection } from "@/components/home/WhyKeralaSection";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const stepIcons = { send: Send, video: Video, plan: ClipboardCheck, plane: Plane };

export default function HomePage() {
  const oncologist = getSpecialist("prem-ravi-varma");

  return (
    <div className="wrap">
      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:gap-12">
        <div>
          <div className="badge">Kerala, India &bull; Medical Navigation &amp; Coordination</div>
          <h1 className="h1 mb-[18px]">
            Right Care.
            <br />
            Clear Plan.
            <br />
            Before You Travel.
          </h1>
          <p className="lede mb-[26px] max-w-[540px]">
            Share your reports, review specialist options and receive a preliminary cost estimate before you decide. Then
            we take care of everything else: medical visa, travel and accommodation, in one complete package.
          </p>
          <div className="flex flex-wrap items-center gap-3 max-sm:[&_.btn]:flex-[1_1_100%]">
            <ButtonLink href="#enquiry" arrow>
              Start Your Enquiry
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.general} />
          </div>
          <p className="mt-3.5 text-sm text-ink-muted">
            Video consultations in your language &bull; Initial review usually within {site.reviewTime}
          </p>
        </div>

        <aside id="how-it-works" aria-labelledby="how-heading">
          <h2 id="how-heading" className="mb-3 text-base font-bold text-forest">
            How It Works
          </h2>
          <ol className="flex flex-col gap-2.5">
            {howItWorks.map((step, i) => {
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
          <ArrowLink href="/patient-journey" className="mt-3.5">
            See the full 9-step patient journey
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
          <span className="badge">Live translation</span>
          <h2 id="consult-heading" className="h2 mb-2.5">
            Talk to the doctor in your own language
          </h2>
          <p className="mb-4 max-w-[560px] text-ink-2">
            Your video consultation runs on Google Meet with live speech translation. You speak in your language, the
            doctor speaks in English, and each of you hears the other translated in near real time.
          </p>
          <CheckList
            className="mb-5 text-[15px] text-ink-2"
            items={[
              "After your reports are reviewed, we schedule the call with the specialist and send you the link.",
              "Join from your phone or computer. No special software needed.",
              "A HealScape coordinator joins every call to help the conversation go smoothly.",
              "You receive a written summary of the key points afterwards, to check and keep.",
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 max-sm:[&_.btn]:flex-[1_1_100%]">
            <ButtonLink href={enquiryLink({ topic: "Request a video consultation", path: "/" })} arrow>
              Request a video consultation
            </ButtonLink>
            <WhatsAppButton message={whatsappMessages.consultation} outline>
              Ask on WhatsApp
            </WhatsAppButton>
          </div>
          <p className="mt-3 text-[13.5px] text-ink-muted">
            Translation is automatic and can make mistakes. For important decisions, such as consent to treatment, we
            recommend a professional interpreter and can help arrange one.
          </p>
        </div>
        <div aria-hidden="true" className="grid gap-3 rounded-2xl bg-forest p-5 text-[#e7f3ee]">
          <div className="flex items-center justify-between text-[13px] text-[#a9cfc0]">
            <span className="inline-flex items-center gap-1.5 before:h-2 before:w-2 before:rounded-full before:bg-mint">
              Live translation on
            </span>
            <span>Video consultation</span>
          </div>
          <div className="rounded-xl bg-white/[0.08] px-3.5 py-3 text-[14.5px]">
            <small className="mb-1 block text-xs text-[#a9cfc0]">Patient &middot; speaking Arabic</small>
            <span lang="ar" dir="rtl" className="block text-right">
              أشعر بألم في صدري عند صعود الدرج.
            </span>
            <span className="mt-1.5 block border-t border-dashed border-white/20 pt-1.5 text-white">
              Doctor hears: &ldquo;I feel chest pain when I climb stairs.&rdquo;
            </span>
          </div>
          <div className="rounded-xl bg-white/[0.08] px-3.5 py-3 text-[14.5px]">
            <small className="mb-1 block text-xs text-[#a9cfc0]">Doctor &middot; speaking English</small>
            &ldquo;How long have you had this pain?&rdquo;
            <span lang="ar" dir="rtl" className="mt-1.5 block border-t border-dashed border-white/20 pt-1.5 text-right text-white">
              يسمع المريض: منذ متى تشعر بهذا الألم؟
            </span>
          </div>
          <div className="text-center text-[12.5px] text-[#a9cfc0]">Example conversation</div>
        </div>
      </section>

      {/* Specialities */}
      <section id="specialities" aria-labelledby="spec-heading" className="mt-10">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 id="spec-heading" className="section-title mb-1">
              Specialities and wellness we coordinate
            </h2>
            <p className="text-[15.5px] text-ink-2">
              Six major medical specialities, plus Kerala&rsquo;s world-renowned Ayurveda and wellness.
            </p>
          </div>
          <ArrowLink href="/specialities">View all specialities</ArrowLink>
        </div>
        <SpecialityTiles />
      </section>

      {/* How we help */}
      <section id="services" aria-labelledby="services-heading" className="mt-10">
        <h2 id="services-heading" className="section-title mb-4">
          How we help
        </h2>
        <div className="grid gap-[18px] lg:grid-cols-[1.45fr_1fr_1fr]">
          {oncologist && <SpecialistCard specialist={oncologist} enquiryPath="/" />}
          <article className="card flex flex-col p-[22px]">
            <span className="icon-tile mb-3.5">
              <Hospital size={20} aria-hidden="true" />
            </span>
            <h3 className="mb-2 text-[17px] font-bold text-forest">Hospital &amp; Specialist Coordination</h3>
            <p className="mb-4 text-[15px] text-ink-2">
              We match your case to suitable JCI- and NABH-accredited hospitals and specialists in Kerala, and arrange
              multidisciplinary opinions where needed.
            </p>
            {/* When partner hospitals agree to be named, list them here. */}
            <ArrowLink href={enquiryLink({ topic: "Hospital & specialist options", path: "/" })} className="mt-auto">
              Ask about hospital options
            </ArrowLink>
          </article>
          <article className="card flex flex-col p-[22px]">
            <span className="icon-tile mb-3.5">
              <Luggage size={20} aria-hidden="true" />
            </span>
            <h3 className="mb-2 text-[17px] font-bold text-forest">Visa, Travel &amp; Accommodation</h3>
            <p className="mb-4 text-[15px] text-ink-2">
              Part of one complete package: medical visa assistance, flights, airport transfers and accommodation near
              your hospital, for you and your family.
            </p>
            <ArrowLink href="#package" className="mt-auto">
              See what&apos;s included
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
            Frequently Asked Questions
          </h2>
          <ArrowLink href="/faq">All questions</ArrowLink>
        </div>
        <FaqList faqs={homeFaqs} openFirst />
      </section>
    </div>
  );
}
