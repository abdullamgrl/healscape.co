import Link from "next/link";
import { footerNav, legalNav, site, trackingOn } from "@/content/site";
import { getI18n } from "@/i18n/server";
import { whatsappLink } from "@/lib/links";
import { CookieSettingsButton } from "./CookieConsent";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { NightScene } from "@/components/scenery/Scenery";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await copyrightYear();
  const { m, l, locale } = await getI18n();
  const t = m.footer;
  const linkClass =
    "font-medium text-[#e4f0e9] no-underline hover:text-white hover:underline";
  return (
    // Night on the backwaters. Desktop: the scene fills the whole footer. Phones and tablets:
    // a band at the bottom whose sky starts in the footer's own colour, so there is no seam.
    <footer className="relative mt-12 overflow-hidden bg-[#0a2430] text-[#cfe3da] lg:min-h-[470px]">
      <NightScene className="absolute inset-x-0 bottom-0 h-[420px] w-full sm:h-[300px] lg:top-0 lg:h-full" />
      <div className="wrap relative flex flex-col pb-6 pt-14 lg:min-h-[470px]">
        <div>
          <div className="grid content-start justify-items-start gap-3.5">
            <Logo href={l("/")} label={m.common.homeLink} light />
            <p className="font-[family-name:var(--font-display)] text-lg italic text-[#cfe3da] rtl:font-sans rtl:not-italic">
              {t.tagline}
            </p>
            <p className="text-sm leading-[1.7] text-[#a9c6ba]">
              <a
                href={`mailto:${site.email}`}
                className="text-[#a9c6ba] no-underline hover:text-white hover:underline"
              >
                {site.email}
              </a>
              <br />
              {t.whatsApp}{" "}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="text-[#a9c6ba] no-underline hover:text-white hover:underline"
              >
                {site.phoneDisplay}
              </a>
              <br />
              {m.site.location}
            </p>
            <Link
              href={l("/enquiry")}
              className="mt-1.5 rounded-full bg-[#f2b441] px-[22px] py-3 text-[15px] font-semibold text-forest no-underline transition-colors hover:bg-[#f6c565]"
            >
              {m.common.startEnquiry}
            </Link>
            <SocialLinks label={t.social} />
          </div>
        </div>
        {/* Phones and tablets leave room for the scene band; links and fine print sit on the water. */}
        <div className="mt-[230px] [text-shadow:0_1px_8px_rgba(4,22,26,0.9)] lg:mt-auto">
          <nav
            aria-label={t.navLabel}
            className="flex flex-wrap gap-x-7 gap-y-2 pb-4 text-[14.5px]"
          >
            {footerNav(m).map((item) => (
              <Link key={item.href} href={l(item.href)} className={linkClass}>
                {item.label}
              </Link>
            ))}
            {/* Privacy and Terms are English-only until their legal review. */}
            {legalNav(m).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                hrefLang={locale === "en" ? undefined : "en"}
                className={linkClass}
              >
                {item.label}
              </Link>
            ))}
            {trackingOn && (
              <CookieSettingsButton label={m.cookies.settings} className={linkClass} />
            )}
          </nav>
          <div className="flex flex-col gap-1.5 border-t border-[#cfe3da]/15 pb-16 pt-4 text-[13px] text-[#8fb1a4] md:flex-row md:justify-between md:gap-6 lg:pb-0">
            <p className="md:shrink-0">
              &copy; {year} {t.rights}
            </p>
            <p className="md:text-end">{t.emergency}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
