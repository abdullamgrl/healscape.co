import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/content/site";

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
  contact: string;
  topic: string;
  speciality?: string;
  language?: string;
  message?: string;
  channel: string;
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

function sender() {
  return { name: site.name, address: process.env.SMTP_USER! };
}

/** Alert to the HealScape team with every detail of the enquiry. */
export async function sendTeamAlert(e: EnquiryEmailData) {
  const rows: [string, string | undefined][] = [
    ["Name", e.name],
    ["Country", e.country],
    ["Phone / email", e.contact],
    ["Enquiring about", e.topic],
    ["Speciality", e.speciality ?? "Not sure yet"],
    ["Preferred language", e.language],
    ["Sent with", e.channel === "email" ? "Email button" : "WhatsApp button"],
    ["Page", e.pagePath],
    ["Enquiry ID", e.id],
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
    "The patient was also shown WhatsApp/email with this message, so it may arrive there too.",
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
        <a href="${SUPABASE_TABLE_URL}">Open all enquiries in Supabase</a>. The patient was also shown WhatsApp or email with this message, so it may arrive there too.
      </p>
    </div>`;

  const to = process.env.ENQUIRY_NOTIFY_TO || site.email;
  await transport().sendMail({
    from: sender(),
    to,
    // "Reply" in Gmail goes straight to the patient when they gave an email address.
    ...(isEmail(e.contact) ? { replyTo: { name: oneLine(e.name), address: e.contact.trim() } } : {}),
    subject: `New enquiry: ${oneLine(e.name, 60)} (${oneLine(e.country, 40)}), ${oneLine(e.topic, 60)}`,
    text,
    html,
  });
}

/*
 * Short confirmation to the patient, only when they gave an email address. It deliberately
 * repeats none of the text typed into the form, so the form can't be used to send
 * someone else a message of the sender's choosing.
 */
export async function sendPatientConfirmation(e: EnquiryEmailData) {
  if (!isEmail(e.contact)) return false;
  const text = [
    "Hello,",
    "",
    "Thank you for contacting HealScape. We've received your enquiry and a coordinator will reply with next steps, usually within " +
      `${site.reviewTime}.`,
    "",
    "If you have medical reports, you can reply to this email and attach them, or send them on WhatsApp: " +
      `${site.phoneDisplay}.`,
    "",
    "HealScape does not provide emergency care. In an emergency, please contact your local emergency services.",
    "",
    "If you didn't send this enquiry, you can ignore this email.",
    "",
    "HealScape",
    site.url,
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#0b332d;line-height:1.55;max-width:560px">
      <p>Hello,</p>
      <p>Thank you for contacting <strong>HealScape</strong>. We've received your enquiry and a coordinator will reply with next steps, usually within ${site.reviewTime}.</p>
      <p>If you have medical reports, you can reply to this email and attach them, or send them on WhatsApp: <a href="https://wa.me/${site.whatsappNumber}">${site.phoneDisplay}</a>.</p>
      <p style="font-size:13.5px;color:#5c6b67">HealScape does not provide emergency care. In an emergency, please contact your local emergency services.<br>If you didn't send this enquiry, you can ignore this email.</p>
      <p>HealScape<br><a href="${site.url}">${site.url.replace("https://", "")}</a></p>
    </div>`;
  await transport().sendMail({
    from: sender(),
    to: e.contact.trim(),
    replyTo: process.env.ENQUIRY_NOTIFY_TO?.split(",")[0]?.trim() || site.email,
    subject: "We've received your enquiry - HealScape",
    text,
    html,
  });
  return true;
}
