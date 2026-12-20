import type { Messages } from "@/i18n/messages";
import { fmt } from "@/i18n/messages";

type StepNumber = keyof Messages["journey"]["steps"];
type PhaseId = keyof Messages["journey"]["phases"];

const phases: { id: PhaseId; steps: StepNumber[] }[] = [
  { id: "phase-1", steps: ["01", "02", "03"] },
  { id: "phase-2", steps: ["04", "05", "06"] },
  { id: "phase-3", steps: ["07", "08", "09"] },
];

export type JourneyStep = { number: string; title: string; chip?: string; text: string; you: string; us: string };
export type JourneyPhase = { id: string; label: string; title: string; summary: string; stepRange: string; steps: JourneyStep[] };

export function getJourneyPhases(m: Messages): JourneyPhase[] {
  return phases.map((p) => ({
    id: p.id,
    ...m.journey.phases[p.id],
    steps: p.steps.map((n) => {
      const s = m.journey.steps[n];
      return { number: n, ...s, chip: s.chip ? fmt(s.chip, { reviewTime: m.site.reviewTime }) : undefined };
    }),
  }));
}

const howItWorksIcons = ["send", "video", "plan", "plane"] as const;

/** The four-step summary shown on the home page. */
export function getHowItWorks(m: Messages) {
  return howItWorksIcons.map((icon) => ({ icon, ...m.journey.howItWorks[icon] }));
}

const prepIcons = ["passport", "reports", "scan", "pill", "history", "companion"] as const;
export type PrepIcon = (typeof prepIcons)[number];

export function getPreparationItems(m: Messages) {
  return prepIcons.map((icon) => ({ icon, ...m.journey.prepare[icon] }));
}
