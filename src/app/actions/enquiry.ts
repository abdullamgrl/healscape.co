"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { getDb } from "@/lib/db";
import { emailConfigured, sendPatientConfirmation, sendTeamAlert } from "@/lib/email";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import type { EnquiryEmailData } from "@/lib/email";

export type SaveEnquiryResult = { ok: true } | { ok: false; reason: "invalid" | "rate_limited" | "error"; message: string };

const RATE_LIMIT = { max: 5, windowMinutes: 10 };

function hashIp(ip: string | null) {
  if (!ip) return null;
  const salt = process.env.ENQUIRY_IP_SALT ?? "";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

/**
 * Saves an enquiry from the public form. No login is needed (anyone may enquire), so the
 * input is validated here, bots are filtered by a honeypot field, and each IP address
 * is limited to a few enquiries every 10 minutes.
 */
export async function saveEnquiry(input: EnquiryInput): Promise<SaveEnquiryResult> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, reason: "invalid", message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }
  const { website, consent, ...data } = parsed.data;
  void consent;
  // A filled honeypot means a bot. Report success so it learns nothing, but store nothing.
  if (website) return { ok: true };

  try {
    const h = await headers();
    const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip");
    const ipHash = hashIp(ip);
    const db = getDb();

    if (ipHash) {
      const since = new Date(Date.now() - RATE_LIMIT.windowMinutes * 60_000);
      const recent = await db.enquiry.count({ where: { ipHash, createdAt: { gte: since } } });
      if (recent >= RATE_LIMIT.max) {
        return {
          ok: false,
          reason: "rate_limited",
          message: "You've sent several enquiries in a short time. Please wait a few minutes, or contact us on WhatsApp.",
        };
      }
    }

    const enquiry = await db.enquiry.create({ data: { ...data, consentAt: new Date(), ipHash } });
    await sendEmails(enquiry.id, data);
    return { ok: true };
  } catch (err) {
    console.error("saveEnquiry failed", err);
    return { ok: false, reason: "error", message: "We couldn't save your enquiry just now." };
  }
}

/**
 * Emails the team and the patient. Awaited (not run after the response) so the work isn't cut
 * short on Vercel; the patient is already in WhatsApp/email by now. A failed email never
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
