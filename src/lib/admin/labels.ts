/* Shared by server and client code in the admin section: no secrets or database access here. */
import type { EnquiryStatus } from "@/generated/prisma/enums";

export const STATUS_ORDER: EnquiryStatus[] = ["NEW", "CONTACTED", "IN_PROGRESS", "CLOSED", "SPAM"];

export const STATUS_LABEL: Record<EnquiryStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  IN_PROGRESS: "In progress",
  CLOSED: "Closed",
  SPAM: "Spam",
};

/** Tailwind classes for the status pill. */
export const STATUS_STYLE: Record<EnquiryStatus, string> = {
  NEW: "bg-amber text-forest",
  CONTACTED: "bg-strip text-emerald-text ring-1 ring-mist",
  IN_PROGRESS: "bg-emerald text-white",
  CLOSED: "bg-line text-ink-2",
  SPAM: "bg-[#f6e3df] text-[#a2321f]",
};

export const OPEN_STATUSES: EnquiryStatus[] = ["NEW", "CONTACTED", "IN_PROGRESS"];

/** Short reference patients see, e.g. HS-7F3A2C: the first 6 characters of the enquiry ID. */
export const enquiryReference = (id: string) => `HS-${id.replace(/-/g, "").slice(0, 6).toUpperCase()}`;

/** "HS-7F3A2C" or "7f3a2c" -> "7f3a2c", or null if it isn't a reference. */
export function parseReference(q: string) {
  const m = q.trim().match(/^(?:hs-?)?([0-9a-f]{6})$/i);
  return m ? m[1].toLowerCase() : null;
}

const IST = "Asia/Kolkata";

export function formatDateTime(d: Date) {
  return (
    new Intl.DateTimeFormat("en-GB", {
      timeZone: IST,
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(d) + " IST"
  );
}

/** "just now", "5 min ago", "3 h ago", "2 days ago", or the date for older items. */
export function timeAgo(d: Date, now: Date) {
  const mins = Math.max(0, Math.round((now.getTime() - d.getTime()) / 60_000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 14) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Intl.DateTimeFormat("en-GB", { timeZone: IST, day: "numeric", month: "short", year: "numeric" }).format(d);
}

/** A new enquiry with no reply after this long is flagged "Needs reply" (the site promises 48–72 hours). */
export const NEEDS_REPLY_HOURS = 24;
