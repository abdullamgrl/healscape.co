import Link from "next/link";
import { footerNav, legalNav, site } from "@/content/site";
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
  const linkClass =
    "font-medium text-[#e4f0e9] no-underline hover:text-white hover:underline";
  return (
    // Night on the backwaters. Desktop: the scene fills the whole footer. Phones and tablets:
    // a band at the bottom whose sky starts in the footer's own colour, so there is no seam.
    <footer className="relative mt-12 overflow-hidden bg-[#0a2430] text-[#cfe3da] lg:min-h-[470px]">
      <NightScene className="absolute inset-x-0 bottom-0 h-[300px] w-full lg:top-0 lg:h-full" />
      <div className="wrap relative flex flex-col pb-6 pt-14 lg:min-h-[470px]">
        <div className="grid gap-10 sm:grid-cols-[auto_auto] sm:justify-start sm:gap-20 lg:gap-28">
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
          </div>
          <nav
            aria-label={t.navLabel}
            className="grid content-start gap-2.5 text-[14.5px]"
          >
            <p className="mb-0.5 text-[13px] font-bold uppercase tracking-[0.12em] text-white">
              {t.help}
            </p>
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
          </nav>
        </div>
        {/* Phones and tablets leave room for the scene band; the copyright sits on the water. */}
        <p className="mt-[230px] border-t border-[#cfe3da]/15 pb-16 pt-4 text-[13px] text-[#8fb1a4] lg:mt-auto lg:pb-0">
          &copy; {year} {t.rights}
        </p>
      </div>
    </footer>
  );
}
