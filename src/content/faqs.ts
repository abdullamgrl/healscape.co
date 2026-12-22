import type { Messages } from "@/i18n/messages";
import { fmt } from "@/i18n/messages";
import { feesPageShown } from "./site";

type FaqId = keyof Messages["faqs"];
type GroupId = keyof Messages["faqGroups"];

/**
 * Answers are plain text so they can also feed FAQ structured data.
 * Links are added by the FAQ component; their labels are in the messages, in this order.
 */
export type Faq = { id: FaqId; question: string; answer: string; links?: { label: string; href: string }[] };
export type FaqGroup = { id: GroupId; title: string; faqs: Faq[] };

const linkHrefs: Partial<Record<FaqId, string[]>> = {
  "how-to-start": ["/enquiry"],
  "not-listed": ["/specialities"],
  ayurveda: ["/specialities#wellness-ayurveda"],
  "which-records": ["/patient-journey#prepare"],
  "fees-guaranteed": ["/fees"],
  package: ["/fees"],
  "travel-support": ["/privacy"],
};

const groups: { id: GroupId; faqs: FaqId[] }[] = [
  { id: "about", faqs: ["what-is-healscape", "how-to-start", "emergencies", "not-listed", "ayurveda"] },
  { id: "reports", faqs: ["which-records", "which-hospital"] },
  { id: "consultations", faqs: ["software"] },
  { id: "fees", faqs: ["fees-guaranteed"] },
  { id: "travel", faqs: ["package", "travel-support", "fertility-eligibility", "companion"] },
];

/** The questions shown on the home page, as in the design concept. */
const homeFaqIds: FaqId[] = [
  "what-is-healscape",
  "how-to-start",
  "which-records",
  "fees-guaranteed",
  "package",
  "travel-support",
];

function getFaq(m: Messages, id: FaqId, contact: { phone: string; email: string }): Faq {
  const f = m.faqs[id];
  const hrefs = linkHrefs[id];
  return {
    id,
    question: f.question,
    answer: fmt(f.answer, { reviewTime: m.site.reviewTime, ...contact }),
    links: hrefs
      ?.map((href, i) => ({ href, label: f.links[i] ?? "" }))
      .filter(({ href }) => feesPageShown || href !== "/fees"),
  };
}

export function getFaqGroups(m: Messages, contact: { phone: string; email: string }): FaqGroup[] {
  return groups.map((g) => ({ id: g.id, title: m.faqGroups[g.id], faqs: g.faqs.map((id) => getFaq(m, id, contact)) }));
}

export function getHomeFaqs(m: Messages, contact: { phone: string; email: string }): Faq[] {
  return homeFaqIds.map((id) => getFaq(m, id, contact));
}
