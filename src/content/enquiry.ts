/**
 * Enquiry topics, in English: the value saved with each enquiry and used in links (?topic=…).
 * The labels shown to visitors are in src/i18n/messages (enquiry.topics, same order).
 */
export const enquiryTopics = [
  "Treatment planning",
  "Request a video consultation",
  "Pre-travel consultation with Dr. Varma",
  "Hospital & specialist options",
  "Complete package quote",
  "Travel, visa & stay support",
  "Something else",
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number];
