import { site } from "./site";

export type JourneyStep = {
  number: string;
  title: string;
  chip?: string;
  text: string;
  you: string;
  us: string;
};

export type JourneyPhase = {
  id: string;
  label: string;
  title: string;
  summary: string;
  stepRange: string;
  steps: JourneyStep[];
};

export const journeyPhases: JourneyPhase[] = [
  {
    id: "phase-1",
    label: "Phase 1",
    title: "Share your case",
    summary: "Before you decide anything",
    stepRange: "Steps 01–03",
    steps: [
      {
        number: "01",
        title: "Send your enquiry",
        text: "Fill in the enquiry form, email us or send a WhatsApp message. Tell us about the condition, what you're looking for and your preferred language.",
        you: "Share your contact details, a short summary of your situation and your preferred language.",
        us: "Reply, explain how we work and tell you exactly which reports we need.",
      },
      {
        number: "02",
        title: "Send your medical reports",
        text: "Send what you have: doctor's summaries, lab results, biopsy reports, ECGs and imaging reports, plus CD/DICOM scan files where available.",
        you: "Send reports by WhatsApp or email.",
        us: "Confirm what we've received and let you know if anything important is missing.",
      },
      {
        number: "03",
        title: "Specialist review",
        chip: `Usually ${site.reviewTime}`,
        text: "Once your records are complete, we match your case to the right specialist in Kerala, who reviews your reports.",
        you: "Wait for the review, and answer any follow-up questions.",
        us: "Coordinate the review and keep you updated.",
      },
    ],
  },
  {
    id: "phase-2",
    label: "Phase 2",
    title: "Get a clear plan",
    summary: "Options and costs, explained",
    stepRange: "Steps 04–06",
    steps: [
      {
        number: "04",
        title: "Video consultation in your language",
        chip: "Live translation • fee shared first",
        text: "Speak with the specialist on Google Meet with live speech translation: you talk in your language and hear the doctor in it too. Any fee is shared with you before you book.",
        you: "Choose whether you want a consultation, join from your phone or computer, and ask your questions.",
        us: "Book the time, join the call to help it go smoothly, and send you a written summary afterwards.",
      },
      {
        number: "05",
        title: "Treatment plan & package quote",
        text: "You receive the suggested treatment, hospital options, expected length of stay and one package quote: the hospital's preliminary estimate plus visa, travel and accommodation.",
        you: "Review the plan, ideally with your own doctor at home.",
        us: "Explain the plan in plain language and answer your questions.",
      },
      {
        number: "06",
        title: "Your decision",
        chip: "No obligation",
        text: "Take the time you need. Compare options, ask questions, or stop here. You only travel if and when you decide to.",
        you: "Decide whether to go ahead, and when.",
        us: "Put no pressure on you, and help you plan dates if you go ahead.",
      },
    ],
  },
  {
    id: "phase-3",
    label: "Phase 3",
    title: "Travel & treatment",
    summary: "Only if you choose to go ahead",
    stepRange: "Steps 07–09",
    steps: [
      {
        number: "07",
        title: "Visa, travel & accommodation",
        chip: "All in your package",
        text: "We handle the arrangements: medical visa assistance for you and your attendants, flights, airport pickup and accommodation near your hospital. Visa decisions are made by the Indian authorities.",
        you: "Share your passport details and pack your reports.",
        us: "Prepare your visa application, book flights, confirm admission, and arrange transfers and stay.",
      },
      {
        number: "08",
        title: "Treatment in Kerala",
        text: "The treating hospital examines you in person and confirms the final treatment plan and cost. Our coordinator supports you and your family throughout your stay.",
        you: "Attend your appointments and focus on getting better.",
        us: "Manage your package on the ground, help with communication and keep your family informed.",
      },
      {
        number: "09",
        title: "Going home & follow-up",
        text: "Before you leave, we make sure you have your discharge summary and reports, and that follow-up arrangements with your treating team are clear.",
        you: "Travel home with your records and follow your doctor's advice.",
        us: "Help connect you with your treating team for follow-up questions.",
      },
    ],
  },
];

/** The four-step summary shown on the home page. */
export const howItWorks = [
  { title: "Send Your Enquiry", text: "Use our form, email or WhatsApp", icon: "send" },
  {
    title: "Review & Consultation",
    text: "Specialist review, then a video consultation in your language",
    icon: "video",
  },
  {
    title: "Plan & Package Quote",
    text: "Treatment options, hospital estimate, visa, travel & stay",
    icon: "plan",
  },
  { title: "Visa, Travel & Stay", text: "Visa, flights, transfers & accommodation, handled for you", icon: "plane" },
] as const;

export const preparationItems = [
  {
    title: "Valid passport",
    text: "Check your passport's expiry date early. We'll need passport details for you and anyone travelling with you to prepare visa applications.",
    icon: "passport",
  },
  {
    title: "Recent medical reports",
    text: "Doctor's summaries, lab results and biopsy reports. Recent reports help the specialist give a more accurate opinion.",
    icon: "reports",
  },
  {
    title: "Scans & imaging files",
    text: "MRI, CT and PET scans on CD or as DICOM files, not just the written report, where available.",
    icon: "scan",
  },
  {
    title: "Current medications",
    text: "A list of every medicine you take, with doses. Bring enough supply for your whole stay.",
    icon: "pill",
  },
  {
    title: "Treatment history",
    text: "Any past surgeries, treatments and allergies, with dates if you have them.",
    icon: "history",
  },
  {
    title: "A companion",
    text: "We recommend travelling with a family member or friend. Their visa, travel and stay can be included in your package.",
    icon: "companion",
  },
] as const;
