"use server";

import { getDb } from "@/lib/db";
import { getIpHash } from "@/lib/request";
import { emailConfigured, sendPatientConfirmation, sendTeamAlert } from "@/lib/email";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import type { EnquiryEmailData } from "@/lib/email";

export type SaveEnquiryResult = { ok: true } | { ok: false; reason: "invalid" | "rate_limited" | "error"; message: string };

const RATE_LIMIT = { max: 5, windowMinutes: 10 };

/**
 * Saves an enquiry from the public form. No login is needed (anyone may enquire), so the
 * input is validated here, bots are filtered by a honeypot field, and each IP address
 * is limited to a few enquiries every 10 minutes.
 */
const errors = {
  en: {
    invalid: "Please check the form.",
    rateLimited: "You've sent several enquiries in a short time. Please wait a few minutes, or contact us on WhatsApp.",
    error: "We couldn't save your enquiry just now.",
  },
  ar: {
    invalid: "يرجى التحقق من بيانات النموذج.",
    rateLimited: "أرسلت عدة استفسارات خلال وقت قصير. يرجى الانتظار بضع دقائق، أو التواصل معنا عبر واتساب.",
    error: "تعذّر حفظ استفسارك الآن.",
  },
};

export async function saveEnquiry(input: EnquiryInput): Promise<SaveEnquiryResult> {
  const t = typeof input?.pagePath === "string" && /^\/ar(\/|$)/.test(input.pagePath) ? errors.ar : errors.en;
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    // Field messages are English; Arabic visitors get a general one.
    const first = parsed.error.issues[0]?.message;
    return { ok: false, reason: "invalid", message: (t === errors.en && first) || t.invalid };
  }
  const { website, consent, ...data } = parsed.data;
  void consent;
  // A filled honeypot means a bot. Report success so it learns nothing, but store nothing.
  if (website) return { ok: true };

  try {
    const ipHash = await getIpHash();
    const db = getDb();

    if (ipHash) {
      const since = new Date(Date.now() - RATE_LIMIT.windowMinutes * 60_000);
      const recent = await db.enquiry.count({ where: { ipHash, createdAt: { gte: since } } });
      if (recent >= RATE_LIMIT.max) {
        return {
          ok: false,
          reason: "rate_limited",
          message: t.rateLimited,
        };
      }
    }

    const enquiry = await db.enquiry.create({ data: { ...data, consentAt: new Date(), ipHash } });
    await sendEmails(enquiry.id, data);
    return { ok: true };
  } catch (err) {
    console.error("saveEnquiry failed", err);
    return { ok: false, reason: "error", message: t.error };
  }
}

/**
 * Emails the team and the patient. Awaited (not run after the response) so the work isn't cut
 * short on Vercel; the form shows "Sending…" meanwhile. A failed email never
 * fails the enquiry: it is saved, and notified_at stays empty so the team can spot it.
 */
async function sendEmails(id: string, data: Omit<EnquiryEmailData, "id">) {
  if (!emailConfigured()) {
    console.warn("Enquiry emails skipped: SMTP_USER / SMTP_APP_PASSWORD not set");
    return;
  }
  const db = getDb();
  const enquiry = { id, ...data };
  const [alert, confirmation] = await Promise.allSettled([sendTeamAlert(enquiry), sendPatientConfirmation(enquiry)]);
  const now = new Date();
  if (alert.status === "rejected") console.error("Team alert email failed", alert.reason);
  if (confirmation.status === "rejected") console.error("Patient confirmation email failed", confirmation.reason);
  const update = {
    ...(alert.status === "fulfilled" ? { notifiedAt: now } : {}),
    ...(confirmation.status === "fulfilled" && confirmation.value ? { confirmedAt: now } : {}),
  };
  if (Object.keys(update).length) {
    await db.enquiry.update({ where: { id }, data: update }).catch((err) => console.error("Could not record email status", err));
  }
}
