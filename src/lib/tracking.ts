import { site } from "@/content/site";

/*
 * Google Analytics and Meta ad measurement, only after a visitor accepts cookies.
 *
 * This is a medical site, so both get as little as possible: page views, "enquiry sent" and
 * "WhatsApp clicked". Page addresses are cut down to the path plus advert tags, because
 * enquiry links (?speciality=…) and anchors (#heart) say which treatment someone looked at.
 * Meta's own script always sends the full address, so events go to its pixel address directly
 * and the script is not loaded.
 */

const { googleAnalytics: gaId, metaPixel: metaId } = site.tracking;
const LIVE_HOST = "healscape.co"; // previews and local copies must not count as visits
const KEY = "hs-cookie-choice";

export type Choice = "accepted" | "declined" | null;
export type TrackedEvent = "page" | "enquiry" | "whatsapp";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// --- The visitor's choice -------------------------------------------------------------------

let choice: Choice | undefined;
let settingsOpen = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((f) => f());

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getChoice(): Choice {
  if (choice === undefined) {
    try {
      const saved = localStorage.getItem(KEY);
      choice = saved === "accepted" || saved === "declined" ? saved : null;
    } catch {
      choice = null;
    }
  }
  return choice;
}

export const bannerVisible = () => settingsOpen || getChoice() === null;

export function openCookieSettings() {
  settingsOpen = true;
  notify();
}

export function choose(next: "accepted" | "declined") {
  const before = getChoice();
  choice = next;
  settingsOpen = false;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage blocked: the choice lasts for this visit.
  }
  notify();
  if (before === "accepted" && next === "declined") {
    removeCookies();
    window.location.reload(); // unloads Google's script
  }
}

function removeCookies() {
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) continue;
    for (const domain of ["", `; domain=.${LIVE_HOST}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

// --- What is sent ---------------------------------------------------------------------------

/** Advert tags that show which ad or campaign brought a visitor. */
const AD_TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid"];

// The address the visitor arrived at; read once, because moving around the site drops the tags.
const landing = typeof window === "undefined" ? "" : window.location.search;
let previousPage = "";
let started = false;

/** Our page address without anything about health; advert tags only on the first page view. */
function cleanAddress(withAdTags: boolean) {
  const url = new URL(window.location.pathname, window.location.origin);
  if (withAdTags) {
    const from = new URLSearchParams(landing);
    for (const tag of AD_TAGS) {
      const value = from.get(tag);
      if (value) url.searchParams.set(tag, value);
    }
  }
  return url.href;
}

function cleanReferrer() {
  if (previousPage) return previousPage;
  try {
    const { origin, host } = new URL(document.referrer);
    return host === window.location.host ? "" : `${origin}/`;
  } catch {
    return "";
  }
}

// Google's script expects the arguments object itself, not an array.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

function start() {
  started = true;
  if (!gaId) return;
  gtag("js", new Date());
  gtag("config", gaId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: cleanAddress(true),
    page_referrer: cleanReferrer(),
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.append(script);
}

/** Meta's first-party cookies: a random visitor number, and the ad click if there was one. */
function metaCookie(name: "_fbp" | "_fbc", make: () => string | null) {
  const saved = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]+)`))?.[1];
  const value = saved ?? make();
  if (value) document.cookie = `${name}=${value}; path=/; max-age=${90 * 86400}; samesite=lax; secure`;
  return value;
}

function sendToMeta(event: string, page: string, referrer: string) {
  const now = Date.now();
  const fbp = metaCookie("_fbp", () => `fb.1.${now}.${crypto.getRandomValues(new Uint32Array(1))[0]}`);
  const fbc = metaCookie("_fbc", () => {
    const click = new URLSearchParams(landing).get("fbclid");
    return click ? `fb.1.${now}.${click}` : null;
  });
  const query = new URLSearchParams({ id: metaId, ev: event, dl: page, rl: referrer, if: "false", ts: String(now) });
  if (fbp) query.set("fbp", fbp);
  if (fbc) query.set("fbc", fbc);
  new Image().src = `https://www.facebook.com/tr/?${query}`;
}

const names: Record<TrackedEvent, { ga: string; meta: string }> = {
  page: { ga: "page_view", meta: "PageView" },
  enquiry: { ga: "generate_lead", meta: "Lead" },
  whatsapp: { ga: "whatsapp_click", meta: "Contact" },
};

/** Reports an event, if the visitor accepted cookies. Carries no details about the visitor. */
export function track(event: TrackedEvent) {
  if (getChoice() !== "accepted" || window.location.hostname !== LIVE_HOST) return;
  const first = !started;
  if (first) start();
  const page = cleanAddress(first);
  const referrer = cleanReferrer();
  if (gaId) gtag("event", names[event].ga, { page_location: page, page_referrer: referrer });
  if (metaId) sendToMeta(names[event].meta, page, referrer);
  if (event === "page") previousPage = cleanAddress(false);
}
