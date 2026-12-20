"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { saveEnquiry } from "@/app/actions/enquiry";
import { enquiryTopics, suggestedLanguages } from "@/content/enquiry";
import { site } from "@/content/site";
import { specialityNames } from "@/content/specialities";
import { NOT_SURE } from "@/lib/enquiry-schema";

type EnquiryFormProps = {
  defaultSpeciality?: string;
  defaultTopic?: string;
};

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; name: string; email: string }
  | { kind: "failed"; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/*
 * One "Send enquiry" button: the enquiry is saved to the database, the team gets an email
 * alert, and the patient gets a confirmation at the email address they enter (required).
 */
export function EnquiryForm({ defaultSpeciality, defaultTopic }: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const missing: string[] = [];
    if (!value("name")) missing.push("your name");
    if (!value("country")) missing.push("your country");
    if (!value("email")) missing.push("your email address");
    if (missing.length) return setStatus({ kind: "failed", message: `Please add ${missing.join(", ")}.` });
    if (!EMAIL_RE.test(value("email"))) return setStatus({ kind: "failed", message: "Please check your email address." });
    if (data.get("consent") !== "on") return setStatus({ kind: "failed", message: "Please tick the consent box to continue." });

    setStatus({ kind: "sending" });
    const result = await saveEnquiry({
      name: value("name"),
      country: value("country"),
      email: value("email"),
      phone: value("phone") || undefined,
      topic: value("topic") as (typeof enquiryTopics)[number],
      speciality: value("speciality") || undefined,
      language: value("language") || undefined,
      message: value("message") || undefined,
      pagePath: window.location.pathname,
      consent: true,
      website: value("website") || undefined,
    }).catch(() => ({ ok: false as const, message: "" }));

    setStatus(
      result.ok
        ? { kind: "sent", name: value("name"), email: value("email") }
        : {
            kind: "failed",
            message: `${result.message || "We couldn't send your enquiry just now."} Please try again, or email us at ${site.email}.`,
          },
    );
  }

  if (status.kind === "sent") {
    return (
      <div
        role="status"
        className="grid justify-items-start gap-3 rounded-[var(--radius-card)] bg-white p-[18px] text-ink sm:p-6"
      >
        <span className="icon-tile">
          <CheckCircle2 size={22} aria-hidden="true" />
        </span>
        <h3 className="text-[20px] font-bold text-forest">Thank you, {status.name}. We&apos;ve received your enquiry.</h3>
        <p className="text-[15px] text-ink-2">
          We&apos;ve sent a confirmation to <strong className="text-forest">{status.email}</strong>. A coordinator will
          reply with next steps, usually within {site.reviewTime}.
        </p>
        <p className="text-[15px] text-ink-2">
          If you have medical reports, you can reply to that email and attach them. Can&apos;t see it? Please check your
          spam folder.
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="text-link mt-1 font-semibold">
          Send another enquiry
        </button>
      </div>
    );
  }

  const sending = status.kind === "sending";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={sending}
      className="relative grid gap-3.5 rounded-[var(--radius-card)] bg-white p-[18px] text-ink sm:grid-cols-2 sm:p-6"
    >
      <div className="field">
        <label htmlFor="f-name">Full name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-country">Country of residence</label>
        <input id="f-country" name="country" type="text" autoComplete="country-name" required />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email address</label>
        <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required />
      </div>
      <div className="field">
        <label htmlFor="f-phone">
          Phone or WhatsApp <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="With country code, e.g. +968" />
      </div>
      <div className="field">
        <label htmlFor="f-topic">I&apos;m enquiring about</label>
        <select id="f-topic" name="topic" defaultValue={defaultTopic ?? enquiryTopics[0]}>
          {enquiryTopics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-speciality">Speciality</label>
        <select id="f-speciality" name="speciality" defaultValue={defaultSpeciality ?? NOT_SURE}>
          <option>{NOT_SURE}</option>
          {specialityNames.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="f-language">Your preferred language</label>
        <input
          id="f-language"
          name="language"
          type="text"
          list="lang-list"
          placeholder="e.g. Arabic, Swahili, Bengali"
        />
        <datalist id="lang-list">
          {suggestedLanguages.map((l) => (
            <option key={l} value={l} />
          ))}
        </datalist>
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="f-message">
          Brief description <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <textarea
          id="f-message"
          name="message"
          placeholder="e.g. Diagnosis so far, treatment you're considering, preferred travel dates"
        />
      </div>
      <label className="flex items-start gap-2.5 text-[13.5px] text-ink-2 sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-[3px] h-[18px] w-[18px] shrink-0 accent-forest" />
        <span>
          I agree that HealScape may use these details, and any medical reports I send, to coordinate my enquiry, as
          described in the{" "}
          <Link href="/privacy" className="inline-link">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p role="alert" className="text-sm text-[#a2321f] empty:hidden sm:col-span-2">
        {status.kind === "failed" ? status.message : ""}
      </p>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto sm:min-w-[220px]" disabled={sending}>
          {sending ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      <p className="text-[13px] text-ink-muted sm:col-span-2">
        We&apos;ll email you a confirmation. You can reply to it with your medical reports.
        <strong className="mt-1 block font-semibold text-ink-2">
          Not for emergencies: please contact your local emergency services.
        </strong>
      </p>
    </form>
  );
}

/** Reads ?speciality= and ?topic= from the URL and pre-selects them. */
export function EnquiryFormFromUrl() {
  const params = useSearchParams();
  const speciality = params.get("speciality") ?? undefined;
  const topic = params.get("topic") ?? undefined;
  const validSpeciality = speciality && specialityNames.includes(speciality) ? speciality : undefined;
  const validTopic = topic && (enquiryTopics as readonly string[]).includes(topic) ? topic : undefined;
  // The key remounts the form when the presets change, so the new defaults apply.
  return (
    <EnquiryForm
      key={`${validSpeciality ?? ""}|${validTopic ?? ""}`}
      defaultSpeciality={validSpeciality}
      defaultTopic={validTopic}
    />
  );
}
