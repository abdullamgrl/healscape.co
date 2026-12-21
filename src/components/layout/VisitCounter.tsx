"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

/** Drops everything after "?": enquiry links carry the treatment a visitor chose. */
function withoutQuery(event: BeforeSendEvent) {
  return { ...event, url: event.url.split(/[?#]/)[0] };
}

/** Anonymous, cookie-free visit counts (Vercel Web Analytics). Not used in the admin section. */
export function VisitCounter() {
  return <Analytics beforeSend={withoutQuery} />;
}
