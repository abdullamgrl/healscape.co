"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { saveEnquiry } from "@/app/actions/enquiry";
import { enquiryTopics, suggestedLanguages } from "@/content/enquiry";
import { specialityNames } from "@/content/specialities";
import { NOT_SURE } from "@/lib/enquiry-schema";
import { mailtoLink, whatsappLink } from "@/lib/links";

type Channel = "whatsapp" | "email";
type SaveState = { kind: "idle" } | { kind: "saving"; channel: Channel } | { kind: "saved"; channel: Channel } | { kind: "failed"; channel: Channel; message: string };

type EnquiryFormProps = {
  defaultSpeciality?: string;
  defaultTopic?: string;
};

/*
 * The form saves the enquiry to the database and, in the same click, opens WhatsApp or the
 * patient's email app with the message ready to send (so the team is told, and reports can
 * be attached). WhatsApp/email opens first: browsers block pop-ups opened after a wait, and
 * the enquiry still reaches us if saving fails.
 */
export function EnquiryForm({ defaultSpeciality, defaultTopic }: EnquiryFormProps) {
  const [error, setError] = useState("");
  const [save, setSave] = useState<SaveState>({ kind: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = submitter?.value === "email" ? "email" : "whatsapp";
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const missing: string[] = [];
    if (!value("name")) missing.push("your name");
    if (!value("country")) missing.push("your country");
    if (!value("contact")) missing.push("a phone number or email");
    if (missing.length) {
      setError(`Please add ${missing.join(", ")}.`);
      return;
    }
    if (data.get("consent") !== "on") {
      setError("Please tick the consent box to continue.");
      return;
    }
    setError("");

    const lines = [
      "Hello HealScape, I would like to make an enquiry.",
      "",
      `Name: ${value("name")}`,
      `Country: ${value("country")}`,
      `Contact: ${value("contact")}`,
      `Enquiry about: ${value("topic")}`,
    ];
    if (value("speciality") && value("speciality") !== NOT_SURE) lines.push(`Speciality: ${value("speciality")}`);
    if (value("language")) lines.push(`Preferred language: ${value("language")}`);
    if (value("message")) lines.push("", `Details: ${value("message")}`);
    const text = lines.join("\n");

    // Start saving before opening WhatsApp/email, then open it straight away (still inside the click).
    setSave({ kind: "saving", channel });
    const saving = saveEnquiry({
      name: value("name"),
      country: value("country"),
      contact: value("contact"),
      topic: value("topic") as (typeof enquiryTopics)[number],
      speciality: value("speciality") || undefined,
      language: value("language") || undefined,
      message: value("message") || undefined,
      channel,
      pagePath: window.location.pathname,
      consent: true,
      website: value("website") || undefined,
    }).catch(() => ({ ok: false as const, reason: "error" as const, message: "We couldn't save your enquiry just now." }));

    if (channel === "email") {
      window.location.href = mailtoLink(`Enquiry from ${value("name")} (${value("country")})`, text);
    } else {
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    }

    const result = await saving;
    setSave(result.ok ? { kind: "saved", channel } : { kind: "failed", channel, message: result.message });
  }

  const appName = (c: Channel) => (c === "email" ? "your email app" : "WhatsApp");

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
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
        <label htmlFor="f-contact">Phone or email</label>
        <input id="f-contact" name="contact" type="text" autoComplete="email" required />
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
      <div className="field">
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
        {error}
      </p>
      <div aria-live="polite" className="empty:hidden sm:col-span-2">
        {save.kind === "saved" && (
          <p className="rounded-[10px] bg-strip px-3.5 py-3 text-sm text-forest">
            <strong>Thank you, we&apos;ve received your enquiry.</strong> Please also press send in{" "}
            {appName(save.channel)} so your message and any reports reach our team.
          </p>
        )}
        {save.kind === "failed" && (
          <p className="rounded-[10px] bg-[#fdf1ec] px-3.5 py-3 text-sm text-[#7a2a16]">
            {save.message} Your message is ready in {appName(save.channel)}: please press send there, or contact us
            directly.
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2.5 sm:col-span-2 [&_.btn]:flex-[1_1_200px]">
        <button type="submit" name="channel" value="whatsapp" className="btn btn-whatsapp" disabled={save.kind === "saving"}>
          Send via WhatsApp
        </button>
        <button type="submit" name="channel" value="email" className="btn btn-outline" disabled={save.kind === "saving"}>
          Send via Email
        </button>
      </div>
      <p className="text-[13px] text-ink-muted sm:col-span-2">
        We save your enquiry and open WhatsApp or your email app with your message ready to send. You can attach
        reports there.
        <strong className="mt-1 block font-semibold text-ink-2">Not for emergencies: please contact your local emergency services.</strong>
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
