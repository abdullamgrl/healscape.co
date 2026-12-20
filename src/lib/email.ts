import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/content/site";
import { enquiryTopics } from "@/content/enquiry";
import { getSpecialities } from "@/content/specialities";
import { getMessages } from "@/i18n/messages";
import { enquiryReference } from "@/lib/admin/labels";
import {
  confirmationEmailHtml,
  confirmationEmailSubject,
  confirmationEmailText,
  signInEmailHtml,
  teamAlertHtml,
  teamAlertText,
  type ConfirmationEmailData,
  type TeamAlertData,
} from "@/lib/email-templates";

/*
 * Sends enquiry emails through the Google Workspace mailbox (smtp.gmail.com) using an
 * App Password. Settings (set in .env locally and in Vercel):
 *   SMTP_USER            the Workspace mailbox that sends, e.g. care@healscape.co
 *   SMTP_APP_PASSWORD    its 16-character Google App Password
 *   ENQUIRY_NOTIFY_TO    where team alerts go (comma-separated); defaults to site.email
 */


export type EnquiryEmailData = {
  id: string;
  name: string;
  country: string;
  email: string;
  phone?: string;
  topic: string;
  speciality?: string;
  language?: string;
  message?: string;
  pagePath?: string;
};

export function emailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_APP_PASSWORD);
}

function transport() {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_APP_PASSWORD?.replace(/\s+/g, "") },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

const EMAIL_RE = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[a-z]{2,}$/i;
export const isEmail = (v: string) => EMAIL_RE.test(v.trim());

/** Keeps patient text on one line where it goes into a header (subject, names). */
const oneLine = (v: string, max = 80) => v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max);


/**
 * First name for "Thank you, Ahmed." Only letters (any language), apostrophes, hyphens and
 * dots, at most 40 characters; anything else (links, numbers, symbols) gives no name.
 */
export function safeFirstName(name: string) {
  // Skip a leading title, so "Dr. Ravi Menon" gives "Ravi".
  const words = name.trim().split(/\s+/);
  const first = (/^(dr|mr|mrs|ms|miss|prof|sheikh|sh)\.?$/i.test(words[0] ?? "") ? words[1] : words[0]) ?? "";
  return /^[\p{L}\p{M}][\p{L}\p{M}'’.-]{0,39}$/u.test(first) ? first : undefined;
}

/** The site language an enquiry was sent from, from its page address (/ar/… is Arabic). */
const localeOf = (pagePath?: string) => (pagePath && /^\/ar(\/|$)/.test(pagePath) ? "ar" : "en");

function sender() {
  return { name: site.name, address: process.env.SMTP_USER! };
}

/** Alert to the HealScape team with every detail of the enquiry (design: email-templates.ts). */
export async function sendTeamAlert(e: EnquiryEmailData) {
  const reference = enquiryReference(e.id);
  const digits = e.phone?.replace(/\D/g, "");
  const data: TeamAlertData = {
    reference,
    receivedAt:
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date()) + " IST",
    name: oneLine(e.name, 120),
    country: oneLine(e.country, 80),
    email: e.email.trim(),
    phone: e.phone,
    phoneDigits: digits && digits.length >= 8 && digits.length <= 15 ? digits : undefined,
    topic: e.topic,
    speciality: e.speciality,
    language: e.language,
    message: e.message,
    pagePath: e.pagePath,
    siteLanguage: localeOf(e.pagePath) === "ar" ? "Arabic (patient sees Arabic emails)" : undefined,
    siteUrl: site.url,
    enquiryUrl: `${site.url}/admin/enquiries/${e.id}`,
    adminUrl: `${site.url}/admin`,
  };

  const to = process.env.ENQUIRY_NOTIFY_TO || site.email;
  await transport().sendMail({
    from: sender(),
    to,
    // "Reply" in Gmail goes straight to the patient.
    replyTo: { name: oneLine(e.name), address: e.email.trim() },
    subject: `New enquiry ${reference}: ${oneLine(e.name, 60)} (${oneLine(e.country, 40)}), ${oneLine(e.topic, 60)}`,
    text: teamAlertText(data),
    html: teamAlertHtml(data),
  });
}

/*
 * Confirmation to the patient's email address (design: src/lib/email-templates.ts). Of what
 * was typed into the form it repeats only a checked first name; topic and speciality come
 * from fixed lists. So nobody can use the form to send a stranger a message of their own.
 */
export async function sendPatientConfirmation(e: EnquiryEmailData) {
  if (!isEmail(e.email)) return false;
  const reference = enquiryReference(e.id);
  const locale = localeOf(e.pagePath);
  const m = getMessages(locale);
  // Saved values are English; show the patient the labels in their language.
  const topicIndex = (enquiryTopics as readonly string[]).indexOf(e.topic);
  const speciality = getSpecialities(m).find((s) => s.value === e.speciality);
  const data: ConfirmationEmailData = {
    locale,
    firstName: safeFirstName(e.name),
    reference,
    topic: topicIndex >= 0 ? m.enquiry.topics[topicIndex] : e.topic,
    speciality: speciality?.name ?? e.speciality,
    reviewTime: m.site.reviewTime,
    siteUrl: site.url,
    siteEmail: process.env.ENQUIRY_NOTIFY_TO?.split(",")[0]?.trim() || site.email,
    phoneDisplay: site.phoneDisplay,
    whatsappNumber: site.whatsappNumber,
    location: m.site.location,
  };
  await transport().sendMail({
    from: sender(),
    to: e.email.trim(),
    replyTo: data.siteEmail,
    subject: confirmationEmailSubject(data),
    text: confirmationEmailText(data),
    html: confirmationEmailHtml(data),
  });
  return true;
}

/** One-time sign-in link for the admin section. */
export async function sendSignInLink(to: { email: string; name: string }, url: string, minutes: number) {
  await transport().sendMail({
    from: sender(),
    to: to.email,
    subject: "Your HealScape admin sign-in link",
    text: [
      `Hello ${to.name},`,
      "",
      `Sign in to the HealScape enquiries dashboard (the link works once and expires in ${minutes} minutes):`,
      url,
      "",
      "If you didn't ask to sign in, you can ignore this email. Don't forward it.",
    ].join("\n"),
    html: signInEmailHtml({ name: to.name, url, minutes, siteUrl: site.url }),
  });
}
