import type { Messages } from "@/i18n/messages";
import { en } from "@/i18n/messages/en";

export type SpecialityId =
  | "cancer-care"
  | "heart"
  | "orthopaedics"
  | "neuro"
  | "kidney-liver-digestive"
  | "womens-health"
  | "wellness-ayurveda";

type SpecialityBase = {
  /** Also the anchor on /specialities, e.g. /specialities#heart */
  id: SpecialityId;
  /** "wellness" areas (Ayurveda) are highlighted in amber and complement medical care. */
  kind: "medical" | "wellness";
  /** Specialist ids from specialists.ts shown in this block. */
  specialistIds?: string[];
};

const specialityBase: SpecialityBase[] = [
  { id: "cancer-care", kind: "medical", specialistIds: ["prem-ravi-varma"] },
  { id: "heart", kind: "medical" },
  { id: "orthopaedics", kind: "medical" },
  { id: "neuro", kind: "medical" },
  { id: "kidney-liver-digestive", kind: "medical" },
  { id: "womens-health", kind: "medical" },
  { id: "wellness-ayurveda", kind: "wellness" },
];

export type Speciality = SpecialityBase & {
  /** English name: the value saved with an enquiry and used in links (?speciality=…). */
  value: string;
  name: string;
  covers: string;
  description: string;
  coordinated: string[];
  reports: string[];
};

/** Specialities with their text in the given language. */
export function getSpecialities(m: Messages): Speciality[] {
  return specialityBase.map((s) => ({ ...s, value: en.specialities[s.id].name, ...m.specialities[s.id] }));
}

/** English names, as saved with enquiries. */
export const specialityNames: string[] = specialityBase.map((s) => en.specialities[s.id].name);
