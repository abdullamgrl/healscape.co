import { site } from "./site";

/**
 * Answers are plain text so they can also feed FAQ structured data.
 * Links are added by the FAQ component where `links` is set.
 */
export type Faq = {
  id: string;
  question: string;
  answer: string;
  links?: { label: string; href: string }[];
};

export type FaqGroup = { id: string; title: string; faqs: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "about",
    title: "About HealScape",
    faqs: [
      {
        id: "what-is-healscape",
        question: "What is HealScape, and does it diagnose or treat directly?",
        answer:
          "HealScape is an international patient care and medical navigation service based in Kerala, India. We do not diagnose or treat. All clinical evaluations, diagnoses and treatments are carried out by qualified healthcare professionals and accredited hospitals.",
      },
      {
        id: "how-to-start",
        question: "How do I start, and do I have to travel?",
        answer: `Message us on WhatsApp (${site.phoneDisplay}), email ${site.email} or use the enquiry form. We'll reply with next steps and tell you which reports to send. After a specialist review, you can have a video consultation in your language and receive a preliminary cost estimate. There is no obligation to travel.`,
        links: [{ label: "Start your enquiry", href: "/enquiry" }],
      },
      {
        id: "emergencies",
        question: "Can HealScape help in a medical emergency?",
        answer:
          "No. HealScape is not an emergency service. If you need urgent medical help, contact your local emergency services or go to the nearest hospital.",
      },
      {
        id: "not-listed",
        question: "My condition isn't listed. Can you still help?",
        answer:
          "Ask us anyway. Our speciality pages show examples, not every condition. We'll tell you honestly whether we can coordinate care for your case. Organ transplants are not currently offered.",
        links: [{ label: "See specialities", href: "/specialities" }],
      },
      {
        id: "ayurveda",
        question: "Do you coordinate Ayurveda and wellness programmes?",
        answer:
          "Yes. Kerala is known worldwide as the home of Ayurveda. We coordinate Panchakarma, rejuvenation, yoga and wellness programmes at centres run by qualified Ayurveda doctors, including centres classified by Kerala Tourism, and recovery stays after hospital treatment with your doctor's approval. Ayurveda complements medical care; it does not replace treatment for serious conditions. International guests can travel on India's e-Ayush visa.",
        links: [{ label: "Wellness & Ayurveda", href: "/specialities#wellness-ayurveda" }],
      },
    ],
  },
  {
    id: "reports",
    title: "Reports & review",
    faqs: [
      {
        id: "which-records",
        question: "What medical records should I share, and how long does a review take?",
        answer: `Doctor summaries, lab results, biopsy reports, ECGs and imaging reports, plus CD/DICOM files where available. Once we have complete records, an initial review and proposal usually takes ${site.reviewTime}, depending on case complexity and specialist availability.`,
        links: [{ label: "What to prepare", href: "/patient-journey#prepare" }],
      },
      {
        id: "which-hospital",
        question: "Which doctor and hospital will I be matched with?",
        answer:
          "We match your case to suitable specialists at JCI- and NABH-accredited hospitals in Kerala. The doctor and hospital are always confirmed with you before anything is booked.",
      },
    ],
  },
  {
    id: "consultations",
    title: "Consultations & language",
    faqs: [
      {
        id: "own-language",
        question: "Can I speak to the doctor in my own language?",
        answer:
          "Yes. Video consultations take place on Google Meet with live speech translation, so you can speak in your language and hear the doctor translated, and the doctor hears you in English. A HealScape coordinator joins every call, and we send you a written summary of the key points afterwards. Automatic translation can make mistakes, so for important decisions such as consent to treatment we recommend a professional interpreter and can help arrange one. We always tell you before translation is used.",
      },
      {
        id: "software",
        question: "Do I need special software for the video call?",
        answer:
          "No. You join from your phone or computer using the link we send you. Consultations are scheduled by HealScape after your reports are reviewed, so the specialist is prepared for your call.",
      },
    ],
  },
  {
    id: "fees",
    title: "Fees & costs",
    faqs: [
      {
        id: "fees-guaranteed",
        question: "Are online consultations free, and are cost estimates guaranteed?",
        answer:
          "Online specialist consultations depend on availability and carry a fee, which we share before you book. Our coordination fees are explained in advance. Cost estimates are preliminary; the treating hospital confirms the final cost after an in-person examination.",
        links: [{ label: "Fees & transparency", href: "/fees" }],
      },
    ],
  },
  {
    id: "travel",
    title: "Travel, family & privacy",
    faqs: [
      {
        id: "package",
        question: "What does the HealScape package include?",
        answer:
          "One package covers specialist review and video consultation, hospital and treatment coordination, medical visa assistance for you and your attendants, flights and airport transfers, accommodation near your hospital for you and your family, and a coordinator throughout your stay. Ayurveda recovery programmes can be added. Your package quote includes the treating hospital's preliminary estimate, and the hospital confirms final treatment costs after examining you. Visa decisions are made by the Indian authorities.",
        links: [{ label: "Fees & transparency", href: "/fees" }],
      },
      {
        id: "travel-support",
        question: "What travel, family and data-privacy support is available?",
        answer:
          "We arrange admission, medical visa assistance, flights, airport transfers and accommodation for you and your family as part of one package, with a dedicated coordinator to support you and your family throughout your visit. Your medical records are kept confidential and shared only with the specialists and hospitals involved in your case, with your consent.",
        links: [{ label: "Privacy Policy", href: "/privacy" }],
      },
      {
        id: "fertility-eligibility",
        question: "Are all fertility treatments available to international patients?",
        answer:
          "Not all. Some fertility treatments are restricted for foreign nationals under Indian regulations, so we confirm eligibility case by case before you make any plans.",
      },
      {
        id: "companion",
        question: "Can a family member travel with me?",
        answer:
          "Yes, and we recommend it. Their visa, travel and accommodation close to your hospital can be included in your package.",
      },
    ],
  },
];

/** The questions shown on the home page, as in the design concept. */
export const homeFaqIds = [
  "what-is-healscape",
  "how-to-start",
  "which-records",
  "fees-guaranteed",
  "package",
  "own-language",
  "travel-support",
];

export const allFaqs: Faq[] = faqGroups.flatMap((g) => g.faqs);

export const homeFaqs: Faq[] = homeFaqIds
  .map((id) => allFaqs.find((f) => f.id === id))
  .filter((f): f is Faq => Boolean(f));
