import Link from "next/link";
import { footerNav, legalNav, site } from "@/content/site";
import { fmt } from "@/i18n/messages";
import { getI18n } from "@/i18n/server";
import { whatsappLink } from "@/lib/links";
import { Logo } from "@/components/ui/Logo";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await copyrightYear();
  const { m, l, locale } = await getI18n();
  const t = m.footer;
  return (
    <footer className="mt-12 border-t border-line bg-sand">
      <div className="wrap">
        <div className="grid gap-8 py-8 md:grid-cols-[1.2fr_2fr]">
          <div className="grid content-start gap-3 text-[14.5px] text-forest">
            <Logo href={l("/")} label={m.common.homeLink} />
            <p className="max-w-[340px] text-ink-2">{fmt(t.blurb, { base: m.site.base })}</p>
            <p>
              {t.basedIn} <strong className="font-semibold">{m.site.location}</strong>
            </p>
            <p>
              {t.email}{" "}
              <a href={`mailto:${site.email}`} className="font-semibold no-underline hover:underline">
                {site.email}
              </a>
            </p>
            <p>
              {t.whatsApp}{" "}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-semibold no-underline hover:underline"
              >
                {site.phoneDisplay}
              </a>
            </p>
            {/* TODO: add the registered company name and office address once confirmed. */}
          </div>
          <nav aria-label={t.navLabel} className="grid content-start gap-x-6 gap-y-2.5 text-[14.5px] sm:grid-cols-2 md:grid-cols-3">
            {footerNav(m).map((item) => (
              <Link key={item.href} href={l(item.href)} className="font-medium text-forest no-underline hover:underline">
                {item.label}
              </Link>
            ))}
            {/* Privacy and Terms are English-only until their legal review. */}
            {legalNav(m).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                hrefLang={locale === "en" ? undefined : "en"}
                className="font-medium text-forest no-underline hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-[#e2dbcf] pb-6 pt-4 text-center text-[13.5px] text-ink-2">
          {t.englishOnly && <p className="mb-1.5">{t.englishOnly}</p>}
          <p>
            <strong className="text-forest">{t.notForEmergencies}</strong> {t.emergencyText}
          </p>
          <p className="mt-1.5">{t.disclaimer}</p>
          <p className="mt-1.5">
            &copy; {year} {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
