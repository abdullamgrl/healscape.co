import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/content/site";
import { confirmationEmailHtml, confirmationEmailText, type ConfirmationEmailData } from "@/lib/email-templates";

/*
 * Sends enquiry emails through the Google Workspace mailbox (smtp.gmail.com) using an
 * App Password. Settings (set in .env locally and in Vercel):
 *   SMTP_USER            the Workspace mailbox that sends, e.g. care@healscape.co
 *   SMTP_APP_PASSWORD    its 16-character Google App Password
 *   ENQUIRY_NOTIFY_TO    where team alerts go (comma-separated); defaults to site.email
 */

const SUPABASE_TABLE_URL = "https://supabase.com/dashboard/project/gbqawhvincgrnbpvdjak/editor";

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

const escapeHtml = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Short reference patients can quote, e.g. HS-7F3A2C (first 6 characters of the enquiry ID). */
export const enquiryReference = (id: string) => `HS-${id.replace(/-/g, "").slice(0, 6).toUpperCase()}`;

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

function sender() {
  return { name: site.name, address: process.env.SMTP_USER! };
}

/** Alert to the HealScape team with every detail of the enquiry. */
export async function sendTeamAlert(e: EnquiryEmailData) {
  const rows: [string, string | undefined][] = [
    ["Name", e.name],
    ["Country", e.country],
    ["Email", e.email],
    ["Phone / WhatsApp", e.phone],
    ["Enquiring about", e.topic],
    ["Speciality", e.speciality ?? "Not sure yet"],
    ["Preferred language", e.language],
    ["Page", e.pagePath],
    ["Reference", enquiryReference(e.id)],
  ];
  const filled = rows.filter((r): r is [string, string] => Boolean(r[1]));
  const text = [
    "New enquiry from the HealScape website.",
    "",
    ...filled.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    e.message ?? "(none)",
    "",
    `All enquiries: ${SUPABASE_TABLE_URL}`,
    "Reply to this email to answer the patient directly.",
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#0b332d;line-height:1.5">
      <h2 style="margin:0 0 12px;font-size:18px">New enquiry from the website</h2>
      <table style="border-collapse:collapse">
        ${filled
          .map(
            ([k, v]) =>
              `<tr><td style="padding:4px 16px 4px 0;color:#5c6b67;vertical-align:top">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:16px 0 4px;color:#5c6b67">Message</p>
      <p style="margin:0;white-space:pre-wrap;background:#eef5f1;padding:12px;border-radius:8px">${escapeHtml(e.message ?? "(none)")}</p>
      <p style="margin:16px 0 0;font-size:13px;color:#5c6b67">
        Reply to this email to answer the patient directly. <a href="${SUPABASE_TABLE_URL}">Open all enquiries in Supabase</a>.
      </p>
    </div>`;

  const to = process.env.ENQUIRY_NOTIFY_TO || site.email;
  await transport().sendMail({
    from: sender(),
    to,
    // "Reply" in Gmail goes straight to the patient.
    replyTo: { name: oneLine(e.name), address: e.email.trim() },
    subject: `New enquiry ${enquiryReference(e.id)}: ${oneLine(e.name, 60)} (${oneLine(e.country, 40)}), ${oneLine(e.topic, 60)}`,
    text,
    html,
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
  const data: ConfirmationEmailData = {
    firstName: safeFirstName(e.name),
    reference,
    topic: e.topic,
    speciality: e.speciality,
    reviewTime: site.reviewTime,
    siteUrl: site.url,
    siteEmail: process.env.ENQUIRY_NOTIFY_TO?.split(",")[0]?.trim() || site.email,
    phoneDisplay: site.phoneDisplay,
    whatsappNumber: site.whatsappNumber,
    location: site.location,
  };
  await transport().sendMail({
    from: sender(),
    to: e.email.trim(),
    replyTo: data.siteEmail,
    subject: `We've received your enquiry (${reference})`,
    text: confirmationEmailText(data),
    html: confirmationEmailHtml(data),
  });
  return true;
}
