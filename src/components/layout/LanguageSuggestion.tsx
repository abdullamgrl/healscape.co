"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Languages } from "lucide-react";
import { localeInfo, switchLocalePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

const KEY = "hs-language-choice";

/** Called when a visitor picks a language (or says no thanks), so the suggestion stops. */
export function rememberLanguageChoice() {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    // Private mode or storage blocked: the suggestion may show again, which is harmless.
  }
}

const noSubscribe = () => () => {};

/** Does this browser's language setting suggest offering the other language? */
function wantsOther(to: Locale) {
  try {
    if (localStorage.getItem(KEY)) return false;
  } catch {
    return false;
  }
  const langs = (navigator.languages?.length ? navigator.languages : [navigator.language]).map((l) => l.toLowerCase());
  const readsArabic = langs.some((l) => l === "ar" || l.startsWith("ar-"));
  // English page: offer Arabic to browsers that list Arabic. Arabic page: offer English to browsers that don't.
  return to === "ar" ? readsArabic : !readsArabic;
}

/*
 * A small bar under the header offering the page in the visitor's language, based on their
 * browser's language setting (not their location: many Gulf residents read English).
 * It never redirects, and it is decided in the browser, so pages stay cached and the
 * same for search engines. Shown only where the other language is public.
 */
export function LanguageSuggestion({ to, t }: { to: Locale; t: Messages["header"]["suggest"] }) {
  const pathname = usePathname();
  const offer = useSyncExternalStore(noSubscribe, () => wantsOther(to), () => false);
  const [closed, setClosed] = useState(false);
  if (!offer || closed) return null;

  return (
    <div lang={localeInfo[to].htmlLang} dir={localeInfo[to].dir} className="border-b border-line bg-strip">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-2.5 text-[14.5px] text-forest">
        <span className="inline-flex items-center gap-2">
          <Languages size={17} aria-hidden="true" />
          {t.text}
        </span>
        <Link
          href={switchLocalePath(pathname, to)}
          hrefLang={to}
          onClick={rememberLanguageChoice}
          className="rounded-[10px] bg-forest px-3.5 py-1.5 font-semibold text-white no-underline hover:bg-forest-dark"
        >
          {t.action}
        </Link>
        <button
          type="button"
          onClick={() => {
            rememberLanguageChoice();
            setClosed(true);
          }}
          className="rounded-[10px] px-2 py-1.5 font-medium text-ink-2 underline-offset-2 hover:underline"
        >
          {t.dismiss}
        </button>
      </div>
    </div>
  );
}
