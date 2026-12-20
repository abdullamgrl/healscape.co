import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, localePath, type Locale } from "./config";
import { getMessages } from "./messages";

/** The current page's language, from the [lang] folder. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!value || !isLocale(value)) notFound();
  return value;
}

/** Language, its text, and a helper that turns "/fees" into this language's address. */
export async function getI18n() {
  const locale = await getLocale();
  return { locale, m: getMessages(locale), l: (path: string) => localePath(locale, path) };
}
