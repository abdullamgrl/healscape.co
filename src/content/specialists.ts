export type Specialist = {
  id: string;
  name: string;
  /** Short label above the name, e.g. "Our consulting oncologist" */
  eyebrow: string;
  role: string;
  summary: string;
  credentials: string[];
  photo: { src: string; alt: string };
  /** Topic pre-selected in the enquiry form by this specialist's button. */
  enquiryTopic: string;
};

/*
 * Only list specialists who have agreed in writing to be named.
 * Keep each one's written consent (name, photo, credentials) on file, and check the
 * credentials with them before publishing. Dr. Varma: consent on file (confirmed Dec 2026).
 */
export const specialists: Specialist[] = [
  {
    id: "prem-ravi-varma",
    name: "Dr. P. K. Prem Ravi Varma",
    eyebrow: "Our consulting oncologist",
    role: "First opinions & online consultations — oncology & complex care",
    summary:
      "Our consulting medical oncologist, available for first opinions and online consultations.",
    credentials: [
      "Senior Medical Oncologist, Cochin Cancer Research Centre",
      "MBBS (Calicut); Clinical Oncology, Royal Cancer Hospital, London",
      "Master's in Acute & Molecular Oncology (Liverpool & Madrid)",
      "30+ years' clinical experience • Member, ESMO & ASCO",
    ],
    photo: {
      src: "/images/dr-prem-ravi-varma.jpg",
      alt: "Portrait of Dr. P. K. Prem Ravi Varma",
    },
    enquiryTopic: "Pre-travel consultation with Dr. Varma",
  },
];

export function getSpecialist(id: string): Specialist | undefined {
  return specialists.find((s) => s.id === id);
}
