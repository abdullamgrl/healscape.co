/**
 * Source: HealScape business explainer (Dec 2026), "Fees, transparency, privacy and ethics".
 *
 * TODO before launch: confirm how coordination fees are set (fixed, per case or per
 * service) and whether partner hospitals pay HealScape any fee. If they do, say so here.
 */
export const feePolicies = [
  { area: "Coordination fees", how: "Explained to you in advance, before you commit to anything." },
  { area: "Consultation fees", how: "Shared with you before you book a video consultation." },
  {
    area: "Package quote",
    how: "One quote for visa assistance, flights, transfers, accommodation and coordination, alongside the hospital's preliminary treatment estimate.",
  },
  {
    area: "Treatment costs",
    how: "Given as a preliminary estimate. The treating hospital confirms the final cost after examining you in person.",
  },
  {
    area: "Medical records",
    how: "Kept confidential and shared only with the specialists and hospitals involved in your case, with your consent.",
  },
  {
    area: "Translation",
    how: "You're told before AI translation is used. We recommend a human interpreter for consent and major decisions.",
  },
  {
    area: "Clinical decisions",
    how: "Made only by qualified specialists and hospitals, never by HealScape.",
  },
  { area: "Visas", how: "We prepare and support your application. Visa decisions are made by the Indian authorities." },
  { area: "Emergencies", how: "Out of scope. Please contact your local emergency services." },
  { area: "Pressure to travel", how: "None. You can stop at any point before travel." },
];

export const weDo = [
  "Review your enquiry and tell you which reports to send",
  "Match your case to a suitable specialist and accredited hospital",
  "Arrange video consultations with live translation",
  "Share the treatment plan and one package quote, including the hospital's preliminary estimate",
  "Arrange your medical visa assistance, flights, transfers and accommodation as one package",
  "Support you and your family during treatment and at discharge",
];

export const weDoNot = [
  "Diagnose any condition",
  "Prescribe or change medicines",
  "Make treatment decisions for you",
  "Guarantee outcomes or final costs",
  "Handle medical emergencies",
  "Pressure anyone to travel",
];
