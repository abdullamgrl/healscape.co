import { SiteHeader } from "./SiteHeader";
import { LanguageSuggestion } from "./LanguageSuggestion";
import { mainNav } from "@/content/site";
import { getSpecialities } from "@/content/specialities";
import { isPublic, type Locale } from "@/i18n/config";
import { getI18n } from "@/i18n/server";

/** Fills the (client) site header with text and links in the page's language. */
export async function Header() {
  const { m, l, locale } = await getI18n();
  const other: Locale = locale === "en" ? "ar" : "en";
  const otherLocale = isPublic(other) ? other : undefined;
  return (
    <>
      <SiteHeader
        t={m.header}
        common={m.common}
        nav={mainNav(m).map((n) => ({ ...n, href: l(n.href) }))}
        specialities={getSpecialities(m).map(({ id, kind, name, covers }) => ({
          id,
          kind,
          name,
          covers,
        }))}
        homeHref={l("/")}
        specialitiesHref={l("/specialities")}
        enquiryHref={l("/enquiry")}
        whatsappMessage={m.whatsappMessages.general}
        // The Arabic pages always link back to English; English links to Arabic once it is public.
        otherLocale={otherLocale}
      />
      {otherLocale && (
        <LanguageSuggestion to={otherLocale} t={m.header.suggest} />
      )}
    </>
  );
}
