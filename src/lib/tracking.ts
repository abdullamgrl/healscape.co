import { site } from "@/content/site";

/*
 * Google Analytics and Meta ad measurement, only after a visitor accepts cookies.
 *
 * This is a medical site, so both get as little as possible: page views, "enquiry sent" and
 * "WhatsApp clicked". Page addresses are cut down to the path plus advert tags, because
 * enquiry links (?speciality=…) and anchors (#heart) say which treatment someone looked at.
 *
 * Neither company's script is loaded; events are sent to their collection addresses from here.
 * Meta's script always sends the full address, and Google's obeys switches in the Analytics
 * account (enhanced measurement, automatic email and phone collection) that ignore our cleaning.
 */

const { googleAnalytics: gaId, metaPixel: metaId } = site.tracking;
const LIVE_HOST = "healscape.co"; // previews and local copies must not count as visits
const KEY = "hs-cookie-choice";

export type Choice = "accepted" | "declined" | null;
export type TrackedEvent = "page" | "enquiry" | "whatsapp";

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

function readCookie(name: string) {
  return document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]+)`))?.[1];
}

function writeCookie(name: string, value: string, days: number) {
  document.cookie = `${name}=${value}; path=/; max-age=${days * 86400}; samesite=lax; secure`;
}

const randomNumber = () => crypto.getRandomValues(new Uint32Array(1))[0];

let hits = 0;

/** One Google Analytics 4 event. A visit ends after 30 minutes without activity, as in Google's own script. */
function sendToGoogle(event: string, page: string, referrer: string) {
  const now = Math.floor(Date.now() / 1000);
  const savedVisitor = readCookie("_ga")?.match(/^GA1\.1\.(\d+\.\d+)$/)?.[1];
  const visitor = savedVisitor ?? `${randomNumber()}.${now}`;
  writeCookie("_ga", `GA1.1.${visitor}`, 395);

  // Visit cookie: start time, visit number, last activity, events so far.
  const [start = 0, number = 0, last = 0, count = 0] = (readCookie("_ga_visit") ?? "").split(".").map(Number);
  const isNew = !start || now - last > 30 * 60;
  const visit = isNew ? { start: now, number: number + 1, count: 1 } : { start, number, count: count + 1 };
  writeCookie("_ga_visit", [visit.start, visit.number, now, visit.count].join("."), 395);

  const query = new URLSearchParams({
    v: "2",
    tid: gaId,
    cid: visitor,
    sid: String(visit.start),
    sct: String(visit.number),
    seg: visit.count > 1 ? "1" : "0",
    _s: String(++hits),
    npa: "1", // not for personalised ads
    ul: navigator.language.toLowerCase(),
    sr: `${window.screen.width}x${window.screen.height}`,
    en: event,
    dl: page,
    dr: referrer,
    _et: String(isNew ? 1 : Math.max(1, now - last) * 1000),
  });
  if (isNew) query.set("_ss", "1");
  if (!savedVisitor) query.set("_fv", "1");
  void fetch(`https://www.google-analytics.com/g/collect?${query}`, { method: "POST", mode: "no-cors", keepalive: true }).catch(() => {});
}

/** Meta's first-party cookies: a random visitor number, and the ad click if there was one. */
function metaCookie(name: "_fbp" | "_fbc", make: () => string | null) {
  const value = readCookie(name) ?? make();
  if (value) writeCookie(name, value, 90);
  return value;
}

function sendToMeta(event: string, page: string, referrer: string) {
  const now = Date.now();
  const fbp = metaCookie("_fbp", () => `fb.1.${now}.${randomNumber()}`);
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
  started = true;
  const page = cleanAddress(first);
  const referrer = cleanReferrer();
  if (gaId) sendToGoogle(names[event].ga, page, referrer);
  if (metaId) sendToMeta(names[event].meta, page, referrer);
  if (event === "page") previousPage = cleanAddress(false);
}
