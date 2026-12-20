import { z } from "zod";
import { enquiryTopics } from "@/content/enquiry";
import { specialityNames } from "@/content/specialities";

export const NOT_SURE = "Not sure yet";

const text = (max: number) => z.string().trim().max(max);
const optionalText = (max: number) =>
  text(max)
    .optional()
    .transform((v) => (v ? v : undefined));

/** Server-side rules for the enquiry form. The browser checks the same required fields first. */
export const enquirySchema = z.object({
  name: text(120).min(1, "Please add your name."),
  country: text(80).min(1, "Please add your country."),
  contact: text(160).min(3, "Please add a phone number or email."),
  topic: z.enum(enquiryTopics),
  speciality: z
    .enum([NOT_SURE, ...specialityNames] as [string, ...string[]])
    .optional()
    .transform((v) => (v && v !== NOT_SURE ? v : undefined)),
  language: optionalText(60),
  message: optionalText(3000),
  channel: z.enum(["whatsapp", "email"]),
  pagePath: optionalText(200),
  consent: z.literal(true, { error: "Please tick the consent box to continue." }),
  /** Honeypot: hidden from people, so only bots fill it in. */
  website: z.string().max(0).optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
