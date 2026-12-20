import { site } from "@/content/site";

/** A wa.me link that opens WhatsApp with a prepared message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoLink(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}

type EnquiryPreset = { speciality?: string; topic?: string };

/**
 * Link to an enquiry form with a speciality or topic pre-selected.
 * By default it opens the /enquiry page; pass `path: "/"` to use the form on the home page.
 */
export function enquiryLink(options: EnquiryPreset & { path?: "/enquiry" | "/" } = {}): string {
  const { path = "/enquiry", speciality, topic } = options;
  const params = new URLSearchParams();
  if (speciality) params.set("speciality", speciality);
  if (topic) params.set("topic", topic);
  const query = params.toString();
  const hash = path === "/" ? "#enquiry" : "";
  return `${path}${query ? `?${query}` : ""}${hash}`;
}
