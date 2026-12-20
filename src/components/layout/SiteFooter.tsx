import Link from "next/link";
import { footerNav, legalNav, site } from "@/content/site";
import { fmt } from "@/i18n/messages";
import { getI18n } from "@/i18n/server";
import { whatsappLink } from "@/lib/links";
import { Logo } from "@/components/ui/Logo";
import { NightScene } from "@/components/scenery/Scenery";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await copyrightYear();
  const { m, l, locale } = await getI18n();
  const t = m.footer;
  return (
    // Night on the backwaters: details on the night sky, then the scene with the fine print on the water.
    <footer className="mt-12 overflow-hidden bg-[#0a2430] text-[#cfe3da]">
      <div className="wrap">
        <div className="grid gap-8 pb-4 pt-14 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="grid content-start gap-3 text-[14.5px]">
            <Logo href={l("/")} label={m.common.homeLink} light />
            <p className="max-w-[340px] text-[#a9c6ba]">
              {fmt(t.blurb, { base: m.site.base })}
            </p>
            <p>
              {t.basedIn}{" "}
              <strong className="font-semibold text-white">
                {m.site.location}
              </strong>
            </p>
            <p>
              {t.email}{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-white no-underline hover:underline"
              >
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
                className="font-semibold text-white no-underline hover:underline"
              >
                {site.phoneDisplay}
              </a>
            </p>
            {/* TODO: add the registered company name and office address once confirmed. */}
          </div>
          <nav
            aria-label={t.navLabel}
            className="grid content-start gap-2.5 text-[14.5px]"
          >
            {footerNav(m).map((item) => (
              <Link
                key={item.href}
                href={l(item.href)}
                className="font-medium text-[#e4f0e9] no-underline hover:text-white hover:underline"
              >
                {item.label}
              </Link>
            ))}
            {/* Privacy and Terms are English-only until their legal review. */}
            {legalNav(m).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                hrefLang={locale === "en" ? undefined : "en"}
                className="font-medium text-[#e4f0e9] no-underline hover:text-white hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="relative">
        <NightScene className="absolute inset-0 h-full w-full" />
        <div className="wrap relative pb-[88px] pt-[170px] md:pt-[190px] 2xl:pb-6">
          <div className="mx-auto max-w-[780px] text-center text-[13.5px] text-[#cfe3da] [text-shadow:0_1px_10px_rgba(4,22,26,0.95)]">
            {t.englishOnly && <p className="mb-1.5">{t.englishOnly}</p>}
            <p>
              <strong className="text-white">{t.notForEmergencies}</strong>{" "}
              {t.emergencyText}
            </p>
            <p className="mt-1.5">{t.disclaimer}</p>
            <p className="mt-1.5">
              &copy; {year} {t.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
