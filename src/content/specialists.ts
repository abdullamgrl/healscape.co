import type { Messages } from "@/i18n/messages";
import { enquiryTopics } from "./enquiry";

type SpecialistBase = {
  id: keyof Messages["specialists"];
  photoSrc: string;
  /** Topic pre-selected in the enquiry form by this specialist's button (English value). */
  enquiryTopic: (typeof enquiryTopics)[number];
};

/*
 * Only list specialists who have agreed in writing to be named.
 * Keep each one's written consent (name, photo, credentials) on file, and check the
 * credentials with them before publishing. Dr. Varma: consent on file (confirmed Dec 2026).
 */
const specialistBase: SpecialistBase[] = [
  {
    id: "prem-ravi-varma",
    photoSrc: "/images/dr-prem-ravi-varma-portrait.jpg",
    enquiryTopic: "Pre-travel consultation with Dr. Varma",
  },
];

export type Specialist = SpecialistBase & Messages["specialists"][keyof Messages["specialists"]];

export function getSpecialists(m: Messages): Specialist[] {
  return specialistBase.map((s) => ({ ...s, ...m.specialists[s.id] }));
}

export function getSpecialist(m: Messages, id: string): Specialist | undefined {
  return getSpecialists(m).find((s) => s.id === id);
}
