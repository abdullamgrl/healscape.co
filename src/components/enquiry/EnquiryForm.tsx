"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { saveEnquiry } from "@/app/actions/enquiry";
import { enquiryTopics, type EnquiryTopic } from "@/content/enquiry";
import { fmt, type Messages } from "@/i18n/messages";
import { NOT_SURE, PHONE_RE } from "@/lib/enquiry-schema";
import { track } from "@/lib/tracking";

type Option = { value: string; label: string };

/** Text and choices in the page's language, prepared by EnquirySection (a Server Component). */
export type EnquiryFormText = {
  t: Messages["enquiry"]["form"];
  topics: Option[];
  specialities: Option[];
  privacyHref: string;
  email: string;
  reviewTime: string;
};

type EnquiryFormProps = EnquiryFormText & {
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
export function EnquiryForm({
  defaultSpeciality,
  defaultTopic,
  t,
  topics,
  specialities,
  privacyHref,
  email,
  reviewTime,
}: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const missing: string[] = [];
    if (!value("name")) missing.push(t.missingName);
    if (!value("country")) missing.push(t.missingCountry);
    if (!value("email")) missing.push(t.missingEmail);
    if (!value("phone")) missing.push(t.missingPhone);
    if (missing.length) {
      return setStatus({
        kind: "failed",
        message: `${t.missingPrefix}${missing.join(t.listJoin)}${t.missingSuffix}`,
      });
    }
    if (!EMAIL_RE.test(value("email")))
      return setStatus({ kind: "failed", message: t.badEmail });
    if (!PHONE_RE.test(value("phone")))
      return setStatus({ kind: "failed", message: t.badPhone });
    if (data.get("consent") !== "on")
      return setStatus({ kind: "failed", message: t.needConsent });

    setStatus({ kind: "sending" });
    const result = await saveEnquiry({
      name: value("name"),
      country: value("country"),
      email: value("email"),
      phone: value("phone"),
      topic: value("topic") as EnquiryTopic,
      speciality: value("speciality") || undefined,
      message: value("message") || undefined,
      pagePath: window.location.pathname,
      consent: true,
      website: value("website") || undefined,
    }).catch(() => ({ ok: false as const, message: "" }));

    if (result.ok) track("enquiry"); // counts it only: no details from the form are sent
    setStatus(
      result.ok
        ? { kind: "sent", name: value("name"), email: value("email") }
        : {
            kind: "failed",
            message: `${result.message || t.failed} ${fmt(t.retry, { email })}`,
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
        <h3 className="text-[20px] font-bold text-forest">
          {fmt(t.thanksTitle, { name: status.name })}
        </h3>
        <p className="text-[15px] text-ink-2">
          {t.thanksSentTo}{" "}
          <strong className="text-forest" dir="ltr">
            {status.email}
          </strong>
          . {fmt(t.thanksReply, { reviewTime })}
        </p>
        <p className="text-[15px] text-ink-2">{t.thanksReports}</p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="text-link mt-1 font-semibold"
        >
          {t.sendAnother}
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
        <label htmlFor="f-name">{t.name}</label>
        <input
          id="f-name"
          name="name"
          type="text"
          autoComplete="name"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="f-country">{t.country}</label>
        <input
          id="f-country"
          name="country"
          type="text"
          autoComplete="country-name"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="f-email">{t.email}</label>
        <input
          id="f-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          dir="ltr"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="f-phone">{t.phone}</label>
        <input
          id="f-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          dir="ltr"
          placeholder={t.phonePlaceholder}
          required
        />
      </div>
      <div className="field">
        <label htmlFor="f-topic">{t.topic}</label>
        <select
          id="f-topic"
          name="topic"
          defaultValue={defaultTopic ?? enquiryTopics[0]}
        >
          {topics.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-speciality">{t.speciality}</label>
        <select
          id="f-speciality"
          name="speciality"
          defaultValue={defaultSpeciality ?? NOT_SURE}
        >
          <option value={NOT_SURE}>{t.notSure}</option>
          {specialities.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <div className="field sm:col-span-2">
        <label htmlFor="f-message">
          {t.message}{" "}
          <span className="font-normal text-ink-muted">{t.optional}</span>
        </label>
        <textarea
          id="f-message"
          name="message"
          placeholder={t.messagePlaceholder}
        />
      </div>
      <label className="flex items-start gap-2.5 text-[13.5px] text-ink-2 sm:col-span-2">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-[3px] h-[18px] w-[18px] shrink-0 accent-forest"
        />
        <span>
          {t.consentBefore}{" "}
          <Link href={privacyHref} className="inline-link">
            {t.consentLink}
          </Link>
          {t.consentAfter}
        </span>
      </label>
      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div
        aria-hidden="true"
        className="absolute -start-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="f-website">Website</label>
        <input
          id="f-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <p
        role="alert"
        className="text-sm text-[#a2321f] empty:hidden sm:col-span-2"
      >
        {status.kind === "failed" ? status.message : ""}
      </p>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="btn btn-primary w-full sm:w-auto sm:min-w-[220px]"
          disabled={sending}
        >
          {sending ? t.sending : t.send}
        </button>
      </div>
      <p className="text-[13px] text-ink-muted sm:col-span-2">
        {t.footer}
        <strong className="mt-1 block font-semibold text-ink-2">
          {t.emergency}
        </strong>
      </p>
    </form>
  );
}

/** Reads ?speciality= and ?topic= from the URL and pre-selects them. */
export function EnquiryFormFromUrl(text: EnquiryFormText) {
  const params = useSearchParams();
  const speciality = params.get("speciality") ?? undefined;
  const topic = params.get("topic") ?? undefined;
  const validSpeciality =
    speciality && text.specialities.some((s) => s.value === speciality)
      ? speciality
      : undefined;
  const validTopic =
    topic && (enquiryTopics as readonly string[]).includes(topic)
      ? topic
      : undefined;
  // The key remounts the form when the presets change, so the new defaults apply.
  return (
    <EnquiryForm
      {...text}
      key={`${validSpeciality ?? ""}|${validTopic ?? ""}`}
      defaultSpeciality={validSpeciality}
      defaultTopic={validTopic}
    />
  );
}
