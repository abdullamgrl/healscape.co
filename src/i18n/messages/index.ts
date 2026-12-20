import type { Locale } from "../config";
import { en, type Messages } from "./en";
import { ar } from "./ar";

export type { Messages };

const all: Record<Locale, Messages> = { en, ar };

export const getMessages = (locale: Locale): Messages => all[locale];

/** Fills {placeholders}: fmt("Hello {name}", { name: "Ahmed" }). */
export function fmt(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => (k in values ? String(values[k]) : `{${k}}`));
}
